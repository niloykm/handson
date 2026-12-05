import axios from "axios";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import prisma from "../configs/prisma.js";

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

const signAuthToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

const parseJsonField = (field) => {
  try {
    return JSON.parse(field);
  } catch (e) {
    return [];
  }
};

// this function lets users register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        eventsCreatedCount: 0,
        teamsCreatedCount: 0,
        helpRequestedCount: 0,
        helpOfferedCount: 0,
        skills: "[]",
        causes: "[]"
      }
    });

    const token = signAuthToken(newUser.id);
    res.status(201).json({ success: true, token });
  } catch (error) {
    console.log("ERROR in registerUser:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// this lets users login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) {
      return res.status(400).json({ success: false, message: "User not found or invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid password" });
    } else {
      const token = signAuthToken(user.id);
      res.status(200).json({ success: true, token });
    }
  } catch (error) {
    console.log("ERROR in loginUser:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// this gets user profile
const userProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        teamsJoined: {
          include: {
            team: {
              select: { name: true, avatar: true, description: true, cause: true, memberCount: true }
            }
          }
        },
        joinedEvents: {
          select: { title: true, date: true, location: true }
        },
        pendingHours: {
          include: {
            event: { select: { title: true, date: true, location: true } }
          }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const { password, ...userWithoutPassword } = user;
    userWithoutPassword.skills = parseJsonField(user.skills);
    userWithoutPassword.causes = parseJsonField(user.causes);
    
    // Format teams to match previous behavior
    userWithoutPassword.teams = user.teamsJoined.map(tj => tj.team);
    delete userWithoutPassword.teamsJoined;

    res.status(200).json({ success: true, user: userWithoutPassword });
  } catch (error) {
    console.log("ERROR in userProfile:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// this lets user update their profile
const updateUser = async (req, res) => {
  try {
    const { name, email, skills, causes } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email are required" });
    }

    if (!validator.isEmail(String(email))) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        name: String(name),
        email: String(email),
        ...(skills && { skills: JSON.stringify(skills) }),
        ...(causes && { causes: JSON.stringify(causes) })
      }
    });

    const { password, ...userWithoutPassword } = updatedUser;
    userWithoutPassword.skills = parseJsonField(updatedUser.skills);
    userWithoutPassword.causes = parseJsonField(updatedUser.causes);

    res.status(200).json({ success: true, user: userWithoutPassword });
  } catch (error) {
    if (error?.code === "P2002") {
      return res.status(409).json({ success: false, message: "Email is already in use" });
    }
    console.log("ERROR in updateUser:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Get all pending hours (organizer/admin function)
const getPendingHours = async (req, res) => {
  try {
    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      req.user.role === "organizer" || (req.user.eventsCreatedCount || 0) > 0;

    if (!isAdmin && !isOrganizer) {
      return res.status(403).json({
        success: false,
        message: "Organizer or admin role required to view pending hours",
      });
    }

    const whereClause = isAdmin
      ? { status: "pending" }
      : {
          status: "pending",
          userId: { not: req.user.id },
          event: { creatorId: req.user.id },
        };

    const pendingHours = await prisma.pendingHour.findMany({
      where: whereClause,
      include: {
        user: { select: { name: true, email: true } },
        event: true,
      },
    });

    res.status(200).json({
      success: true,
      pendingHours: pendingHours,
    });
  } catch (error) {
    console.error("Error getting pending hours:", error);
    res.status(500).json({ success: false, message: "Error retrieving pending hours", error: error.message });
  }
};

// Approve pending hours
const approveHours = async (req, res) => {
  try {
    const { userId, pendingHourId } = req.params;
    const approverId = req.user.id;

    const pendingHour = await prisma.pendingHour.findUnique({
      where: { id: pendingHourId },
      include: {
        event: { select: { id: true, creatorId: true, title: true } },
      },
    });

    if (!pendingHour || pendingHour.userId !== userId) {
      return res.status(404).json({ success: false, message: "Pending hour entry not found" });
    }

    if (pendingHour.userId === approverId) {
      return res.status(403).json({
        success: false,
        message: "You cannot approve or reject your own volunteer hours",
      });
    }

    const isAdmin = req.user.role === "admin";
    const isEventOrganizer =
      Boolean(pendingHour.event) && pendingHour.event.creatorId === approverId;

    if (!isAdmin && !isEventOrganizer) {
      return res.status(403).json({
        success: false,
        message: "Only the event organizer or an admin can review these hours",
      });
    }

    if (pendingHour.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Pending hour entry has already been reviewed",
      });
    }

    let verifications = parseJsonField(pendingHour.verifications);
    if (!verifications.includes(approverId)) {
      verifications.push(approverId);
    }

    const pointsEarned = Math.round(pendingHour.hours * 20);

    const updatedUser = await prisma.$transaction(async (tx) => {
      const claim = await tx.pendingHour.updateMany({
        where: { id: pendingHourId, userId, status: "pending" },
        data: {
          status: "approved",
          verifications: JSON.stringify(verifications),
        },
      });

      if (claim.count === 0) {
        throw { status: 400, message: "Pending hour entry has already been reviewed" };
      }

      const nextUser = await tx.user.update({
        where: { id: userId },
        data: {
          volunteerHours: { increment: pendingHour.hours },
          points: { increment: pointsEarned },
        },
        include: { pendingHours: true },
      });

      await tx.notification.create({
        data: {
          type: "application",
          title: "Hours Approved",
          message: `Your pending hours have been approved! You earned ${pointsEarned} points.`,
          userId: userId,
        },
      });

      return nextUser;
    });

    res.status(200).json({
      success: true,
      message: `Hours approved and ${pointsEarned} points awarded`,
      user: {
        volunteerHours: updatedUser.volunteerHours,
        points: updatedUser.points,
        pendingHours: updatedUser.pendingHours,
      },
    });
  } catch (error) {
    if (error && error.status) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error("Error approving hours:", error);
    res.status(500).json({ success: false, message: "Error approving hours", error: error.message });
  }
};

// Reject pending hours
const rejectHours = async (req, res) => {
  try {
    const { userId, pendingHourId } = req.params;
    const reviewerId = req.user.id;

    const pendingHour = await prisma.pendingHour.findUnique({
      where: { id: pendingHourId },
      include: {
        event: { select: { id: true, creatorId: true, title: true } },
      },
    });

    if (!pendingHour || pendingHour.userId !== userId) {
      return res.status(404).json({ success: false, message: "Pending hour entry not found" });
    }

    if (pendingHour.userId === reviewerId) {
      return res.status(403).json({
        success: false,
        message: "You cannot approve or reject your own volunteer hours",
      });
    }

    const isAdmin = req.user.role === "admin";
    const isEventOrganizer =
      Boolean(pendingHour.event) && pendingHour.event.creatorId === reviewerId;

    if (!isAdmin && !isEventOrganizer) {
      return res.status(403).json({
        success: false,
        message: "Only the event organizer or an admin can review these hours",
      });
    }

    if (pendingHour.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Pending hour entry has already been reviewed",
      });
    }

    let verifications = parseJsonField(pendingHour.verifications);
    if (!verifications.includes(reviewerId)) {
      verifications.push(reviewerId);
    }

    const user = await prisma.$transaction(async (tx) => {
      const claim = await tx.pendingHour.updateMany({
        where: { id: pendingHourId, userId, status: "pending" },
        data: {
          status: "rejected",
          verifications: JSON.stringify(verifications),
        },
      });

      if (claim.count === 0) {
        throw { status: 400, message: "Pending hour entry has already been reviewed" };
      }

      const nextUser = await tx.user.findUnique({
        where: { id: userId },
        include: { pendingHours: true },
      });

      await tx.notification.create({
        data: {
          type: "application",
          title: "Hours Rejected",
          message: `Your pending hours have been rejected.`,
          userId: userId,
        },
      });

      return nextUser;
    });

    res.status(200).json({
      success: true,
      message: "Hours have been rejected",
      pendingHours: user?.pendingHours || [],
    });
  } catch (error) {
    if (error && error.status) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error("Error rejecting hours:", error);
    res.status(500).json({ success: false, message: "Error rejecting hours", error: error.message });
  }
};

const googleLogin = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token || typeof token !== "string") {
      return res.status(400).json({ success: false, message: "Google token is required" });
    }

    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(503).json({
        success: false,
        message: "Google authentication is not configured on the server",
      });
    }

    let tokenInfo;
    try {
      const response = await axios.get("https://oauth2.googleapis.com/tokeninfo", {
        params: { id_token: token },
        timeout: 5000,
      });
      tokenInfo = response.data;
    } catch (verifyError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired Google ID token",
      });
    }

    const validIssuers = new Set(["https://accounts.google.com", "accounts.google.com"]);
    const emailVerified =
      tokenInfo?.email_verified === true || tokenInfo?.email_verified === "true";
    const isNotExpired = Number(tokenInfo?.exp) * 1000 > Date.now();

    if (
      !tokenInfo ||
      !tokenInfo.sub ||
      !tokenInfo.email ||
      !emailVerified ||
      !validIssuers.has(tokenInfo.iss) ||
      !isNotExpired ||
      tokenInfo.aud !== process.env.GOOGLE_CLIENT_ID
    ) {
      return res.status(401).json({
        success: false,
        message: "Google token verification failed",
      });
    }

    const { email, name, sub: googleId } = tokenInfo;

    let user = await prisma.user.findFirst({
      where: { OR: [{ googleId }, { email }] },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: name || email.split("@")[0],
          email,
          googleId,
          emailVerified: true,
          verificationLevel: "Bronze",
        },
      });
    } else if (!user.googleId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { googleId, emailVerified: true },
      });
    }

    const backendToken = signAuthToken(user.id);
    const { password, ...userWithoutPassword } = user;
    res.status(200).json({ success: true, token: backendToken, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export {
  approveHours,
  getPendingHours,
  loginUser,
  registerUser,
  rejectHours,
  updateUser,
  userProfile,
  googleLogin,
};
