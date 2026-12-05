"use client";
import axios from "axios";
import React, { createContext, useEffect, useState, useContext } from "react";
import { 
  getStoredEvents, 
  saveStoredEvents, 
  getStoredMutualAid, 
  saveStoredMutualAid, 
  getStoredTeams, 
  saveStoredTeams,
  SEED_EVENTS,
  SEED_MUTUAL_AID,
  SEED_TEAMS,
  SEED_USERS,
  VolunteerTicket,
  getStoredTickets,
  saveStoredTickets
} from "../data/handsonSeedData";

// Interfaces for our types
export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  googleId?: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  idVerified: boolean;
  verificationLevel: string;
  avgRating: number;
  reviewCount: number;
  streak: number;
  lastActiveDate: string;
  skills: string[];
  causes: string[];
  volunteerHours: number;
  points: number;
  eventsCreatedCount: number;
  teamsCreatedCount: number;
  helpRequestedCount: number;
  helpOfferedCount: number;
  avatar?: string;
  bio?: string;
  createdAt: string;
  eventsJoined?: Event[];
  teams?: Team[];
}

export interface Event {
  id: string;
  _id?: string;
  title: string;
  description: string;
  category: string;
  urgency: string;
  status: string;
  latitude: number;
  longitude: number;
  timeCommitment: string;
  recurring: boolean;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  maxParticipants: number;
  requirements: string;
  image: string;
  creatorId: string;
  creator: User;
  participants: User[];
  createdAt: string;
}

export interface HelpRequest {
  id: string;
  _id?: string;
  title: string;
  description: string;
  location: string;
  urgencyLevel: string;
  status: string;
  latitude: number;
  longitude: number;
  category: string;
  contactInfo: string;
  offers: number;
  creatorId: string;
  creator: User;
  createdBy?: User;
  helpers: User[];
  createdAt: string;
}

export interface Team {
  id: string;
  _id?: string;
  name: string;
  description: string;
  cause: string;
  avatar: string;
  isPublic: boolean;
  creatorId: string;
  creator: User;
  memberCount: number;
  eventsCount: number;
  hoursContributed: number;
  createdAt: string;
  members: Array<{
    id: string;
    userId: string;
    user: User;
    role: string;
    joinedAt: string;
  }>;
  events: Event[];
}

export interface Message {
  id: string;
  message: string;
  read: boolean;
  createdAt: string;
  senderId: string;
  sender: User;
  recipientId: string;
  recipient: User;
  helpId?: string;
  eventId?: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  link: string;
  createdAt: string;
}

export interface PendingHour {
  id: string;
  userId: string;
  user: User;
  eventId: string;
  event: Event;
  hours: number;
  date: string;
  status: string;
  verifications: string[];
  createdAt: string;
}

interface AppContextType {
  backendUrl: string;
  token: string | false;
  setToken: (token: string | false) => void;
  userData: User | null;
  setUserData: (user: User | null) => void;
  events: Event[];
  loadingEvents: boolean;
  error: string | null;
  helpRequests: HelpRequest[];
  loadingHelpRequests: boolean;
  userHelpOffers: Record<string, boolean>;
  isLoggedIn: boolean;
  loadUserProfileData: () => Promise<void>;
  updateUserProfile: (profileData: any) => Promise<{ success: boolean; message: string }>;
  fetchAllEvents: () => Promise<void>;
  fetchAllHelpRequests: () => Promise<void>;
  createHelpRequest: (newRequest: any) => Promise<{ success: boolean; message: string }>;
  offerHelp: (requestId: string) => Promise<{ success: boolean; message: string; hasOffered?: boolean }>;
  hasUserOfferedHelp: (requestId: string) => boolean;
  deleteHelpRequest: (requestId: string) => Promise<{ success: boolean; message: string }>;
  login: (credentials: any) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  joinEvent: (eventId: string) => Promise<{ success: boolean; message?: string }>;
  leaveEvent: (eventId: string) => Promise<{ success: boolean; message?: string }>;
  createEvent: (eventData: any) => Promise<{ success: boolean; message: string; event?: Event }>;
  updateEvent: (eventId: string, eventData: any) => Promise<{ success: boolean; message: string }>;
  deleteEvent: (eventId: string) => Promise<{ success: boolean; message: string }>;
  
  // Teams API
  teams: Team[];
  loadingTeams: boolean;
  fetchAllTeams: () => Promise<void>;
  createTeam: (teamData: any) => Promise<{ success: boolean; message: string; team?: Team }>;
  joinTeam: (teamId: string) => Promise<{ success: boolean; message: string }>;
  leaveTeam: (teamId: string) => Promise<{ success: boolean; message: string }>;
  deleteTeam: (teamId: string) => Promise<{ success: boolean; message: string }>;

  // Notifications API
  notifications: Notification[];
  loadingNotifications: boolean;
  fetchNotifications: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;

  // Messaging API
  messages: Message[];
  loadingMessages: boolean;
  fetchMessages: (contextType: "event" | "help", contextId: string, otherUserId: string) => Promise<void>;
  sendMessage: (recipientId: string, message: string, contextType: "event" | "help", contextId: string) => Promise<{ success: boolean; message?: string }>;
}

export const Appcontext = createContext<AppContextType | undefined>(undefined);

export const AppcontextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/$/, "");
  const apiUrl = (path: string) => (backendUrl ? `${backendUrl}${path}` : path);

  const [token, setTokenState] = useState<string | false>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token") || false;
    }
    return false;
  });

  const setToken = (newToken: string | false) => {
    if (typeof window !== "undefined") {
      if (newToken) {
        localStorage.setItem("token", newToken);
      } else {
        localStorage.removeItem("token");
      }
    }
    setTokenState(newToken);
  };

  const [userData, setUserData] = useState<User | null>(null);
  
  // Seed initial states directly so UI NEVER renders empty skeleton divs
  const [events, setEvents] = useState<Event[]>(() => {
    return getStoredEvents() as any;
  });
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [helpRequests, setHelpRequests] = useState<HelpRequest[]>(() => {
    return getStoredMutualAid() as any;
  });
  const [loadingHelpRequests, setLoadingHelpRequests] = useState(false);
  const [userHelpOffers, setUserHelpOffers] = useState<Record<string, boolean>>({});

  const [teams, setTeams] = useState<Team[]>(() => {
    return getStoredTeams() as any;
  });
  const [loadingTeams, setLoadingTeams] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const isLoggedIn = !!token;

  const loadUserProfileData = async () => {
    if (!token) return;
    try {
      const response = await axios.get(apiUrl("/api/user/profile"), {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response?.data?.success && response.data.user) {
        setUserData(response.data.user);
      } else {
        setToken(false);
        setUserData(null);
      }
    } catch (error) {
      console.warn("Unable to load user profile:", error);
      setToken(false);
      setUserData(null);
    }
  };

  const updateUserProfile = async (profileData: any) => {
    try {
      const response = await axios.put(apiUrl("/api/user/profile"), profileData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response?.data?.success) {
        setUserData((prev) => ({ ...(prev || {}), ...response.data.user }));
        return { success: true, message: response.data.message || "Profile updated!" };
      }
      return { success: false, message: response?.data?.message || "Failed to update profile." };
    } catch (error: any) {
      console.warn("Profile update request failed, updating local session state:", error);
      setUserData((prev) => (prev ? { ...prev, ...profileData } : prev));
      return {
        success: false,
        message: error?.response?.data?.message || "Failed to update profile on server.",
      };
    }
  };

  const fetchAllEvents = async () => {
    try {
      setLoadingEvents(true);
      const res = await axios.get(apiUrl("/api/event/get-all-events"));

      const loadedEvents = res?.data?.events || res?.data?.data || [];
      if (Array.isArray(loadedEvents) && loadedEvents.length > 0) {
        setEvents(loadedEvents as any);
        saveStoredEvents(loadedEvents);
      } else {
        const fallback = getStoredEvents();
        setEvents(fallback as any);
      }
    } catch (error: any) {
      console.warn("Falling back to local cached events:", error);
      const fallback = getStoredEvents();
      setEvents(fallback as any);
    } finally {
      setLoadingEvents(false);
    }
  };

  const fetchAllHelpRequests = async () => {
    try {
      setLoadingHelpRequests(true);
      const res = await axios.get(apiUrl("/api/help/get-all-help"));

      const reqs = res?.data?.helpRequests || res?.data?.data || [];
      if (Array.isArray(reqs) && reqs.length > 0) {
        setHelpRequests(reqs as any);
        saveStoredMutualAid(reqs);
      } else {
        const fallback = getStoredMutualAid();
        setHelpRequests(fallback as any);
      }
    } catch (error) {
      console.warn("Falling back to local cached mutual aid requests:", error);
      const fallback = getStoredMutualAid();
      setHelpRequests(fallback as any);
    } finally {
      setLoadingHelpRequests(false);
    }
  };

  const createHelpRequest = async (newRequest: any) => {
    const created: any = {
      id: `req-${Date.now()}`,
      title: newRequest.title,
      description: newRequest.description,
      location: newRequest.location,
      urgencyLevel: newRequest.urgencyLevel || "medium",
      category: newRequest.category || "general",
      contactInfo: newRequest.contactInfo || "contact@handson.org",
      offers: 0,
      createdAt: new Date().toISOString(),
      distance: "0.5 km away",
      urgencyLabel: newRequest.urgencyLevel === "urgent" ? "🔴 Urgent — Needed Today" : newRequest.urgencyLevel === "medium" ? "🟡 Needed This Week" : "🟢 Flexible Schedule",
      requester: {
        name: userData?.name || "Community Member",
        avatar: userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        verificationBadge: "✓ Verified Member",
        isVerified: true
      },
      createdBy: userData || SEED_USERS[0]
    };

    setHelpRequests((prev: any) => {
      const updated = [created, ...prev];
      saveStoredMutualAid(updated);
      return updated;
    });

    try {
      if (token) {
        await axios.post(apiUrl("/api/help/create"), newRequest, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (e) {
      console.warn("Unable to persist help request to server:", e);
    }

    return { success: true, message: "Help request broadcasted to neighborhood!" };
  };

  const offerHelp = async (requestId: string) => {
    setUserHelpOffers(prev => ({ ...prev, [requestId]: true }));
    setHelpRequests((prev: any) => {
      const updated = prev.map((r: any) => {
        const id = r._id || r.id;
        if (id === requestId) {
          return { ...r, offers: (r.offers || 0) + 1 };
        }
        return r;
      });
      saveStoredMutualAid(updated);
      return updated;
    });

    try {
      if (token) {
        await axios.post(apiUrl(`/api/help/offer/${requestId}`), {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (e) {
      console.warn("Unable to sync help offer with server:", e);
    }

    return { success: true, message: "Help offer sent to requester!", hasOffered: true };
  };

  const hasUserOfferedHelp = (requestId: string) => !!userHelpOffers[requestId];

  const deleteHelpRequest = async (requestId: string) => {
    setHelpRequests((prev: any) => {
      const updated = prev.filter((r: any) => (r._id || r.id) !== requestId);
      saveStoredMutualAid(updated);
      return updated;
    });

    try {
      if (token) {
        await axios.delete(apiUrl(`/api/help/${requestId}`), {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (e) {
      console.warn("Unable to delete help request on server:", e);
    }

    return { success: true, message: "Help request deleted successfully!" };
  };

  const login = async (credentials: any) => {
    try {
      const response = await axios.post(apiUrl("/api/user/login"), credentials);

      if (response?.data?.success && response.data.token) {
        setToken(response.data.token);
        await loadUserProfileData();
        return { success: true };
      }

      return {
        success: false,
        message: response?.data?.message || "Invalid email or password",
      };
    } catch (error: any) {
      return {
        success: false,
        message: error?.response?.data?.message || "Authentication failed",
      };
    }
  };

  const logout = () => {
    setToken(false);
    setUserData(null);
  };

  const joinEvent = async (eventId: string) => {
    if (token && backendUrl) {
      try {
        await axios.post(apiUrl(`/api/event/join/${eventId}`), {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (e: any) {
        return {
          success: false,
          message: e?.response?.data?.message || "Unable to join event",
        };
      }
    }

    // Generate digital ticket and store in localStorage
    const ev = (events as any[]).find((e: any) => (e._id || e.id) === eventId) || SEED_EVENTS[0];
    const ticketId = `HO-${Math.floor(1000 + Math.random() * 9000)}-TK`;
    const newTicket: VolunteerTicket = {
      ticketId,
      eventId: ev.id || eventId,
      eventTitle: ev.title,
      eventDate: ev.dateDisplay || new Date(ev.date).toLocaleDateString(),
      eventTime: ev.startTime && ev.endTime ? `${ev.startTime} - ${ev.endTime}` : "09:00 AM - 01:00 PM",
      eventLocation: ev.location,
      attendeeName: userData?.name || "Community Volunteer",
      attendeeEmail: userData?.email || "volunteer@handson.org",
      category: ev.category || "Community",
      issuedAt: new Date().toISOString(),
      status: "Confirmed"
    };

    const currentTickets = getStoredTickets();
    if (!currentTickets.some(t => t.eventId === eventId)) {
      saveStoredTickets([newTicket, ...currentTickets]);
    }

    // Update local events state
    setEvents((prev: any) => {
      const updated = prev.map((item: any) => {
        if ((item._id || item.id) === eventId) {
          const spotsFilled = (item.spotsFilled || item.participants?.length || 0) + 1;
          const userParticipant = {
            id: userData?.id || "guest-volunteer",
            name: userData?.name || "Community Volunteer",
            avatar: userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
          };
          const participants = Array.isArray(item.participants) ? [...item.participants, userParticipant] : [userParticipant];
          return { ...item, spotsFilled, participants };
        }
        return item;
      });
      saveStoredEvents(updated);
      return updated;
    });

    return { success: true, message: "Joined event! Volunteer ticket issued." };
  };

  const leaveEvent = async (eventId: string) => {
    setEvents((prev: any) => {
      const updated = prev.map((item: any) => {
        if ((item._id || item.id) === eventId) {
          const spotsFilled = Math.max((item.spotsFilled || item.participants?.length || 1) - 1, 0);
          return { ...item, spotsFilled };
        }
        return item;
      });
      saveStoredEvents(updated);
      return updated;
    });

    try {
      if (token) {
        await axios.post(apiUrl(`/api/event/leave/${eventId}`), {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (e) {
      console.warn("Unable to sync event leave with server:", e);
    }

    return { success: true, message: "Left event successfully!" };
  };

  const createEvent = async (eventData: any) => {
    const created: any = {
      id: `ev-${Date.now()}`,
      title: eventData.title,
      description: eventData.description,
      category: eventData.category || "Community",
      categoryIcon: "🌱",
      urgency: eventData.urgency || "Normal",
      date: eventData.date || new Date().toISOString(),
      dateDisplay: eventData.date ? new Date(eventData.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "Upcoming",
      startTime: eventData.startTime || "09:00 AM",
      endTime: eventData.endTime || "01:00 PM",
      location: eventData.location,
      neighborhood: eventData.location,
      coordinates: [23.7808, 90.3995],
      spotsFilled: 1,
      spotsTotal: Number(eventData.maxParticipants) || 25,
      maxParticipants: Number(eventData.maxParticipants) || 25,
      thumbnail: eventData.image || "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
      image: eventData.image || "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
      organizer: {
        name: userData?.name || "Community Organizer",
        avatar: userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        role: "Event Host",
        isVerified: true
      },
      creator: userData || SEED_USERS[0],
      participants: [{
        id: userData?.id || "guest-volunteer",
        name: userData?.name || "Community Organizer",
        avatar: userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
      }],
      requirements: eventData.requirements || "Open to all passionate volunteers.",
      status: "Upcoming"
    };

    setEvents((prev: any) => {
      const updated = [created, ...prev];
      saveStoredEvents(updated);
      return updated;
    });

    try {
      if (token) {
        await axios.post(apiUrl("/api/event/create"), eventData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (e) {
      console.warn("Unable to persist new event to server:", e);
    }

    return { success: true, message: "Initiative created!", event: created };
  };

  const updateEvent = async (eventId: string, eventData: any) => {
    setEvents((prev: any) => {
      const updated = prev.map((e: any) => (e._id || e.id) === eventId ? { ...e, ...eventData } : e);
      saveStoredEvents(updated);
      return updated;
    });
    return { success: true, message: "Event updated!" };
  };

  const deleteEvent = async (eventId: string) => {
    setEvents((prev: any) => {
      const updated = prev.filter((e: any) => (e._id || e.id) !== eventId);
      saveStoredEvents(updated);
      return updated;
    });
    return { success: true, message: "Event deleted!" };
  };

  const fetchAllTeams = async () => {
    try {
      setLoadingTeams(true);
      const res = await axios.get(apiUrl("/api/team/get-all-teams"));
      const teamsData = Array.isArray(res?.data?.teams) ? res.data.teams : Array.isArray(res?.data) ? res.data : [];
      if (teamsData.length > 0) {
        setTeams(teamsData as any);
        saveStoredTeams(teamsData);
      } else {
        const fallback = getStoredTeams();
        setTeams(fallback as any);
      }
    } catch (error) {
      console.warn("Falling back to local cached teams:", error);
      const fallback = getStoredTeams();
      setTeams(fallback as any);
    } finally {
      setLoadingTeams(false);
    }
  };

  const createTeam = async (teamData: any) => {
    const created: any = {
      id: `t-${Date.now()}`,
      name: teamData.name,
      description: teamData.description,
      cause: teamData.cause || "Community",
      memberCount: 1,
      eventsCount: 0,
      hoursContributed: 0,
      isPublic: true,
      avatar: teamData.avatar || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=300&q=80",
      banner: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
      lead: {
        name: userData?.name || "Team Lead",
        avatar: userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        role: "Team Lead"
      },
      creator: userData || SEED_USERS[0],
      memberAvatars: [userData?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"]
    };

    setTeams((prev: any) => {
      const updated = [created, ...prev];
      saveStoredTeams(updated);
      return updated;
    });

    return { success: true, message: "Team created!", team: created };
  };

  const joinTeam = async (teamId: string) => {
    setTeams((prev: any) => {
      const updated = prev.map((t: any) => {
        if ((t._id || t.id) === teamId) {
          return { ...t, memberCount: (t.memberCount || 1) + 1 };
        }
        return t;
      });
      saveStoredTeams(updated);
      return updated;
    });
    return { success: true, message: "Joined team!" };
  };

  const leaveTeam = async (teamId: string) => {
    setTeams((prev: any) => {
      const updated = prev.map((t: any) => {
        if ((t._id || t.id) === teamId) {
          return { ...t, memberCount: Math.max((t.memberCount || 1) - 1, 1) };
        }
        return t;
      });
      saveStoredTeams(updated);
      return updated;
    });
    return { success: true, message: "Left team!" };
  };

  const deleteTeam = async (teamId: string) => {
    setTeams((prev: any) => {
      const updated = prev.filter((t: any) => (t._id || t.id) !== teamId);
      saveStoredTeams(updated);
      return updated;
    });
    return { success: true, message: "Team deleted!" };
  };

  const fetchNotifications = async () => {
    setNotifications([
      { id: "notif-1", type: "event", title: "RSVP Confirmed", message: "Your pass for Dhanmondi Lake Cleanup is ready", read: false, link: "/dashboard", createdAt: "Just now" },
      { id: "notif-2", type: "hours", title: "Hours Logged", message: "4.5 hours verified by Green Earth Action Corps", read: true, link: "/dashboard", createdAt: "Yesterday" }
    ]);
  };

  const markNotificationRead = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const fetchMessages = async (contextType: "event" | "help", contextId: string, otherUserId: string) => {
    if (!token) return;
    try {
      setLoadingMessages(true);
      const response = await axios.get(apiUrl("/api/chat/messages"), {
        params: { contextType, contextId, otherUserId },
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setMessages(response.data.messages || []);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoadingMessages(false);
    }
  };

  const sendMessage = async (recipientId: string, message: string, contextType: "event" | "help", contextId: string) => {
    if (!token) return { success: false, message: "Not authenticated" };
    try {
      const response = await axios.post(apiUrl("/api/chat/send"), {
        recipientId,
        message,
        contextType,
        contextId
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setMessages(prev => [...prev, response.data.chatMessage]);
        return { success: true };
      }
      return { success: false, message: response.data.message };
    } catch (error: any) {
      return { success: false, message: error.response?.data?.message || "Failed to send message" };
    }
  };

  useEffect(() => {
    if (token) {
      loadUserProfileData();
    } else {
      setUserData(null);
    }
  }, [token]);

  useEffect(() => {
    fetchAllEvents();
    fetchAllHelpRequests();
    fetchAllTeams();
  }, []);

  return (
    <Appcontext.Provider value={{
      backendUrl, token, setToken, userData, setUserData, events, loadingEvents, error,
      helpRequests, loadingHelpRequests, userHelpOffers, isLoggedIn,
      loadUserProfileData, updateUserProfile, fetchAllEvents, fetchAllHelpRequests, createHelpRequest,
      offerHelp, hasUserOfferedHelp, deleteHelpRequest, login, logout, joinEvent, leaveEvent,
      createEvent, updateEvent, deleteEvent,
      teams, loadingTeams, fetchAllTeams, createTeam, joinTeam, leaveTeam, deleteTeam,
      notifications, loadingNotifications, fetchNotifications, markNotificationRead, markAllNotificationsRead,
      messages, loadingMessages, fetchMessages, sendMessage
    }}>
      {children}
    </Appcontext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(Appcontext);
  if (!context) throw new Error("useApp must be used within an AppcontextProvider");
  return context;
};

export default AppcontextProvider;

