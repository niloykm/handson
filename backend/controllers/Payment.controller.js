import prisma from "../configs/prisma.js";

// Mock Stripe Checkout Session controller
export const createCheckoutSession = async (req, res) => {
  try {
    const { amount, eventId, successUrl, cancelUrl } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ success: false, message: "A positive numeric amount is required" });
    }

    const rawSuccessUrl = typeof successUrl === "string" ? successUrl.trim() : "/support";
    const isSafeUrl =
      (rawSuccessUrl.startsWith("/") && !rawSuccessUrl.startsWith("//")) ||
      rawSuccessUrl.startsWith("http://") ||
      rawSuccessUrl.startsWith("https://");
    if (!isSafeUrl) {
      return res.status(400).json({ success: false, message: "Invalid successUrl" });
    }

    // Generate a mock checkout URL and session ID
    const sessionId = "mock_session_" + Math.random().toString(36).substring(2, 15);
    const separator = rawSuccessUrl.includes("?") ? "&" : "?";
    const mockCheckoutUrl = `${rawSuccessUrl}${separator}session_id=${sessionId}&amount=${parsedAmount}&eventId=${encodeURIComponent(eventId || "")}`;

    return res.status(200).json({
      success: true,
      sessionId,
      url: mockCheckoutUrl,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!sessionId || !sessionId.startsWith("mock_session_")) {
      return res.status(400).json({ success: false, message: "Invalid session ID" });
    }

    // Award volunteer points for donation using explicit Prisma update
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { points: { increment: 100 } },
      select: { id: true, points: true },
    });

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully! 100 points awarded.",
      points: updatedUser.points,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
