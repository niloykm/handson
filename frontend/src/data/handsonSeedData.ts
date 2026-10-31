export interface SeedUser {
  id: string;
  _id?: string;
  name: string;
  email: string;
  avatar: string;
  verificationLevel: string;
  points: number;
  volunteerHours: number;
  role?: string;
}

export interface SeedAttendee {
  id: string;
  name: string;
  avatar: string;
  initials?: string;
}

export interface SeedEvent {
  id: string;
  _id?: string;
  title: string;
  description: string;
  category: "Environment" | "Education" | "Food" | "Healthcare" | "Animals" | "Elderly" | "Community" | "Disaster Relief";
  categoryIcon: string;
  urgency: "Normal" | "Medium" | "High" | "Emergency";
  date: string; // ISO date string or formatted date
  dateDisplay: string;
  startTime: string;
  endTime: string;
  location: string;
  neighborhood: string;
  coordinates: [number, number]; // [lat, lng]
  spotsFilled: number;
  spotsTotal: number;
  maxParticipants: number;
  thumbnail: string;
  image: string;
  organizer: {
    name: string;
    avatar: string;
    role: string;
    isVerified: boolean;
  };
  creator?: SeedUser;
  participants: SeedAttendee[];
  requirements: string;
  status: "Upcoming" | "Active" | "Completed";
}

export interface SeedMutualAid {
  id: string;
  _id?: string;
  title: string;
  description: string;
  category: "health" | "food" | "education" | "elderly" | "general" | "environment";
  urgencyLevel: "urgent" | "medium" | "low";
  urgencyLabel: string;
  distance: string; // e.g. "0.8 km away"
  location: string;
  coordinates: [number, number];
  contactInfo: string;
  offers: number;
  createdAt: string;
  requester: {
    name: string;
    avatar: string;
    verificationBadge: string;
    isVerified: boolean;
  };
  createdBy?: SeedUser;
}

export interface SeedTeam {
  id: string;
  _id?: string;
  name: string;
  description: string;
  cause: string;
  avatar: string;
  banner: string;
  memberCount: number;
  eventsCount: number;
  hoursContributed: number;
  isPublic: boolean;
  lead: {
    name: string;
    avatar: string;
    role: string;
  };
  memberAvatars: string[];
}

export interface SeedTickerItem {
  id: string;
  type: "checkin" | "hours" | "aid" | "team";
  icon: string;
  title: string;
  timeAgo: string;
}

// Curated Unsplash images for community volunteering
export const SEED_USERS: SeedUser[] = [
  {
    id: "u-1",
    _id: "u-1",
    name: "Niloy Kumar Mohonta",
    email: "niloy15-13991@diu.edu.bd",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Lead Organizer • Tier 3",
    points: 1450,
    volunteerHours: 92.5,
    role: "Community Lead"
  },
  {
    id: "u-2",
    _id: "u-2",
    name: "Sarah Rahman",
    email: "sarah.r@handson.org",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Tier 3 Verified",
    points: 1120,
    volunteerHours: 78.0,
    role: "Environmental Specialist"
  },
  {
    id: "u-3",
    _id: "u-3",
    name: "Arif Chowdhury",
    email: "arif.c@handson.org",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Tier 2 Verified",
    points: 840,
    volunteerHours: 54.0,
    role: "Youth STEM Instructor"
  },
  {
    id: "u-4",
    _id: "u-4",
    name: "Maria Santos",
    email: "maria.s@handson.org",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Tier 3 Verified",
    points: 980,
    volunteerHours: 66.5,
    role: "Nutrition & Food Relief"
  },
  {
    id: "u-5",
    _id: "u-5",
    name: "Tanvir Ahmed",
    email: "tanvir.a@handson.org",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Tier 2 Verified",
    points: 620,
    volunteerHours: 41.0,
    role: "Disaster Response"
  },
  {
    id: "u-6",
    _id: "u-6",
    name: "Fatima Noor",
    email: "fatima.n@handson.org",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
    verificationLevel: "Tier 3 Verified",
    points: 1300,
    volunteerHours: 85.0,
    role: "Clinic Coordinator"
  }
];

export const SEED_EVENTS: SeedEvent[] = [
  {
    id: "ev-1",
    _id: "ev-1",
    title: "Dhanmondi Lakefront Cleanup & Plastic Upcycling Drive",
    description: "Join hands with local environmental stewards to collect single-use plastics, clear shorelines, and sort waste for high-grade eco-brick processing. All gloves, biodegradable sacks, and hydration provided.",
    category: "Environment",
    categoryIcon: "🌱",
    urgency: "Medium",
    date: new Date(Date.now() + 86400000 * 2).toISOString(),
    dateDisplay: "Sat, Nov 14 • 8:30 AM",
    startTime: "08:30 AM",
    endTime: "12:30 PM",
    location: "Dhanmondi Lake Amphitheater, Dhaka",
    neighborhood: "Dhanmondi • 1.2 km away",
    coordinates: [23.7461, 90.3742],
    spotsFilled: 22,
    spotsTotal: 30,
    maxParticipants: 30,
    thumbnail: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Sarah Rahman",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      role: "Lake Conservation Collective",
      isVerified: true
    },
    creator: SEED_USERS[1],
    participants: [
      { id: "p-1", name: "Niloy Kumar", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Arif C.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
      { id: "p-3", name: "Maria S.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" },
      { id: "p-4", name: "Tanvir A.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
      { id: "p-5", name: "Fatima N.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Wear closed-toe shoes and comfortable outdoor clothing. Bring a reusable water bottle.",
    status: "Upcoming"
  },
  {
    id: "ev-2",
    _id: "ev-2",
    title: "Youth STEM & Creative Robotics Workshop",
    description: "Hands-on weekend coding lab introducing underprivileged middle schoolers to basic microcontrollers, visual robotics programming, and problem solving. Tech mentors work in 1:3 student pods.",
    category: "Education",
    categoryIcon: "📚",
    urgency: "Normal",
    date: new Date(Date.now() + 86400000 * 4).toISOString(),
    dateDisplay: "Tue, Nov 17 • 10:00 AM",
    startTime: "10:00 AM",
    endTime: "02:00 PM",
    location: "Uttara Sector 7 Community Center, Dhaka",
    neighborhood: "Uttara • 3.8 km away",
    coordinates: [23.8759, 90.3795],
    spotsFilled: 18,
    spotsTotal: 20,
    maxParticipants: 20,
    thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Arif Chowdhury",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      role: "CodeForTomorrow Lead",
      isVerified: true
    },
    creator: SEED_USERS[2],
    participants: [
      { id: "p-1", name: "Sarah R.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Niloy K.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
      { id: "p-3", name: "Maria S.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Basic computer familiarity. Laptops & hardware toolkits are fully provided on site.",
    status: "Upcoming"
  },
  {
    id: "ev-3",
    _id: "ev-3",
    title: "Fresh Produce Food Bank & Neighborhood Nutrition Box Assembly",
    description: "Pack and distribute 350 boxes of farm-fresh seasonal vegetables, pulses, and pantry essentials for vulnerable families and elderly pensioners. Volunteers help organize, box, and hand out packages.",
    category: "Food",
    categoryIcon: "🍲",
    urgency: "High",
    date: new Date(Date.now() + 86400000 * 6).toISOString(),
    dateDisplay: "Thu, Nov 19 • 9:00 AM",
    startTime: "09:00 AM",
    endTime: "01:30 PM",
    location: "Mirpur 10 Indoor Stadium Hall, Dhaka",
    neighborhood: "Mirpur • 2.5 km away",
    coordinates: [23.8223, 90.3654],
    spotsFilled: 34,
    spotsTotal: 40,
    maxParticipants: 40,
    thumbnail: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
      role: "Mirpur Community Pantry",
      isVerified: true
    },
    creator: SEED_USERS[3],
    participants: [
      { id: "p-1", name: "Niloy K.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Tanvir A.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
      { id: "p-3", name: "Fatima N.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Able to lift 5-10 kg grocery packages comfortably. Aprons and gloves supplied.",
    status: "Upcoming"
  },
  {
    id: "ev-4",
    _id: "ev-4",
    title: "Free Community Vision & Preventive Healthcare Camp",
    description: "Free medical screening day featuring general practitioners, optometrists, and health educators offering vital sign checks, vision tests, and free corrective glasses to low-income neighbors.",
    category: "Healthcare",
    categoryIcon: "🏥",
    urgency: "Emergency",
    date: new Date(Date.now() + 86400000 * 8).toISOString(),
    dateDisplay: "Sat, Nov 21 • 8:30 AM",
    startTime: "08:30 AM",
    endTime: "04:00 PM",
    location: "Banani Model School Grounds, Dhaka",
    neighborhood: "Banani • 1.9 km away",
    coordinates: [23.7936, 90.4043],
    spotsFilled: 42,
    spotsTotal: 50,
    maxParticipants: 50,
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Dr. Fatima Noor",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
      role: "HandsOn Medical Volunteer Corps",
      isVerified: true
    },
    creator: SEED_USERS[5],
    participants: [
      { id: "p-1", name: "Arif C.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Niloy K.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Medical and non-medical volunteers welcome. Check-in desk and patient triage roles available.",
    status: "Upcoming"
  },
  {
    id: "ev-5",
    _id: "ev-5",
    title: "Rescue Animal Shelter Care & Community Adoption Day",
    description: "Support our partner shelter with dog walking, kitten enrichment, facility sanitation, and weekend meet-and-greets for 40+ rescue pets seeking loving forever homes.",
    category: "Animals",
    categoryIcon: "🐾",
    urgency: "Medium",
    date: new Date(Date.now() + 86400000 * 9).toISOString(),
    dateDisplay: "Sun, Nov 22 • 11:00 AM",
    startTime: "11:00 AM",
    endTime: "03:30 PM",
    location: "Gulshan 2 Paws & Claws Rescue Center, Dhaka",
    neighborhood: "Gulshan 2 • 2.1 km away",
    coordinates: [23.7925, 90.4078],
    spotsFilled: 24,
    spotsTotal: 30,
    maxParticipants: 30,
    thumbnail: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Tanvir Ahmed",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      role: "Gulshan Animal Welfare Alliance",
      isVerified: true
    },
    creator: SEED_USERS[4],
    participants: [
      { id: "p-1", name: "Sarah R.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Maria S.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Comfortable around domestic animals. Wear washable denim or track pants.",
    status: "Upcoming"
  },
  {
    id: "ev-6",
    _id: "ev-6",
    title: "Senior Citizens Smartphone & Digital Safety Mentorship",
    description: "Help neighborhood seniors gain confidence with video calling family, banking apps, avoiding digital scams, and telehealth services in an empathetic, one-on-one patient classroom.",
    category: "Elderly",
    categoryIcon: "🤝",
    urgency: "Normal",
    date: new Date(Date.now() + 86400000 * 11).toISOString(),
    dateDisplay: "Tue, Nov 24 • 02:00 PM",
    startTime: "02:00 PM",
    endTime: "05:00 PM",
    location: "Baridhara DOHS Senior Pavilion, Dhaka",
    neighborhood: "Baridhara • 3.2 km away",
    coordinates: [23.8055, 90.4190],
    spotsFilled: 16,
    spotsTotal: 20,
    maxParticipants: 20,
    thumbnail: "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Niloy Kumar Mohonta",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      role: "Digital Bridge Initiative",
      isVerified: true
    },
    creator: SEED_USERS[0],
    participants: [
      { id: "p-1", name: "Arif C.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Fatima N.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Patience and friendly attitude. Coffee and tea refreshments provided for mentors.",
    status: "Upcoming"
  },
  {
    id: "ev-7",
    _id: "ev-7",
    title: "Urban Canopy: 500 Native Tree Planting Drive",
    description: "Revitalizing urban park borders and public school perimeters by planting shade-giving neem, banyan, and flowering saplings with protective bamboo guards.",
    category: "Environment",
    categoryIcon: "🌳",
    urgency: "Medium",
    date: new Date(Date.now() + 86400000 * 13).toISOString(),
    dateDisplay: "Thu, Nov 26 • 7:30 AM",
    startTime: "07:30 AM",
    endTime: "11:30 AM",
    location: "Hatirjheel Eco Island, Dhaka",
    neighborhood: "Hatirjheel • 1.6 km away",
    coordinates: [23.7709, 90.4106],
    spotsFilled: 28,
    spotsTotal: 35,
    maxParticipants: 35,
    thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Sarah Rahman",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      role: "Dhaka Green Belt Project",
      isVerified: true
    },
    creator: SEED_USERS[1],
    participants: [
      { id: "p-1", name: "Niloy K.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Tanvir A.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Gardening shovels and safety gloves provided. Bring sun protection / cap.",
    status: "Upcoming"
  },
  {
    id: "ev-8",
    _id: "ev-8",
    title: "Emergency Monsoon Flood Preparedness & Relief Kit Packing",
    description: "Assembling 1,000 emergency water purification, dry ration, and first-aid kits in anticipation of seasonal coastal and riverbank high-water surges.",
    category: "Disaster Relief",
    categoryIcon: "🆘",
    urgency: "High",
    date: new Date(Date.now() + 86400000 * 15).toISOString(),
    dateDisplay: "Sat, Nov 28 • 09:00 AM",
    startTime: "09:00 AM",
    endTime: "03:00 PM",
    location: "Tejgaon Industrial Area Relief Warehouse, Dhaka",
    neighborhood: "Tejgaon • 2.0 km away",
    coordinates: [23.7597, 90.3923],
    spotsFilled: 48,
    spotsTotal: 60,
    maxParticipants: 60,
    thumbnail: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Tanvir Ahmed",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      role: "Rapid Relief Network",
      isVerified: true
    },
    creator: SEED_USERS[4],
    participants: [
      { id: "p-1", name: "Maria S.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Fatima N.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Energetic volunteers for packaging lines and pallet inventory tagging.",
    status: "Upcoming"
  },
  {
    id: "ev-9",
    _id: "ev-9",
    title: "Children's Community Library Renovation & Book Cataloging",
    description: "Painting colorful reading nooks, assembling kid-friendly wooden book racks, and cataloging 1,200 donated children's books for a low-cost elementary school.",
    category: "Community",
    categoryIcon: "📖",
    urgency: "Normal",
    date: new Date(Date.now() + 86400000 * 17).toISOString(),
    dateDisplay: "Mon, Nov 30 • 10:00 AM",
    startTime: "10:00 AM",
    endTime: "03:00 PM",
    location: "Lalbagh Public Youth Center, Old Dhaka",
    neighborhood: "Old Dhaka • 4.1 km away",
    coordinates: [23.7199, 90.3882],
    spotsFilled: 19,
    spotsTotal: 25,
    maxParticipants: 25,
    thumbnail: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    organizer: {
      name: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
      role: "Books For Every Child",
      isVerified: true
    },
    creator: SEED_USERS[3],
    participants: [
      { id: "p-1", name: "Niloy K.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
      { id: "p-2", name: "Sarah R.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" }
    ],
    requirements: "Creativity and paint enthusiasts welcome! All paint and primer supplied.",
    status: "Upcoming"
  }
];

export const SEED_MUTUAL_AID: SeedMutualAid[] = [
  {
    id: "req-1",
    _id: "req-1",
    title: "Urgent O+ Blood Donor Needed for Emergency Surgery at Square Hospital",
    description: "Post-accident patient scheduled for orthopedic surgery urgently needs 2 bags of verified O+ blood. Transportation to Panthapath will be compensated.",
    category: "health",
    urgencyLevel: "urgent",
    urgencyLabel: "🔴 Urgent — Needed Today",
    distance: "0.6 km away",
    location: "Panthapath, Dhaka",
    coordinates: [23.7525, 90.3843],
    contactInfo: "+880 1711-234567 • Square Hospital Ward 4B",
    offers: 4,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    requester: {
      name: "Zubaida Begum",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Phone & ID Verified",
      isVerified: true
    },
    createdBy: SEED_USERS[5]
  },
  {
    id: "req-2",
    _id: "req-2",
    title: "Grocery Pickup & Heavy Lifting Assistance for Disabled Senior",
    description: "72-year-old retired schoolteacher recovering from knee replacement requires friendly assistance collecting monthly groceries from local market up 3 flights of stairs.",
    category: "elderly",
    urgencyLevel: "medium",
    urgencyLabel: "🟡 Needed This Week",
    distance: "0.9 km away",
    location: "Road 7A, Dhanmondi, Dhaka",
    coordinates: [23.7475, 90.3725],
    contactInfo: "handson-aid@community.org • Dhanmondi Circle",
    offers: 3,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    requester: {
      name: "Rahim Master",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Resident Verified",
      isVerified: true
    },
    createdBy: SEED_USERS[0]
  },
  {
    id: "req-3",
    _id: "req-3",
    title: "High School Algebra & Basic Physics Tutor for SSC Candidate",
    description: "Looking for an energetic university student or graduate to provide 2 weekly tutoring hours for a bright 10th-grade girl whose family cannot afford private coaching.",
    category: "education",
    urgencyLevel: "low",
    urgencyLabel: "🟢 Flexible Schedule",
    distance: "1.4 km away",
    location: "Mirpur 2 Community Hub, Dhaka",
    coordinates: [23.8041, 90.3607],
    contactInfo: "edu-help@handson.org • Mirpur Education Desk",
    offers: 2,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    requester: {
      name: "Nasrin Akhter",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Phone & ID Verified",
      isVerified: true
    },
    createdBy: SEED_USERS[2]
  },
  {
    id: "req-4",
    _id: "req-4",
    title: "Emergency Temporary Foster Care for 3 Rescued Street Puppies",
    description: "3 healthy, vaccinated 6-week-old pups found during heavy rain need a warm, safe temporary foster home for 10 days until adoption day. Food and puppy pads supplied.",
    category: "general",
    urgencyLevel: "urgent",
    urgencyLabel: "🔴 Urgent — Needed Today",
    distance: "1.8 km away",
    location: "Gulshan 1 Lake Park, Dhaka",
    coordinates: [23.7788, 90.4183],
    contactInfo: "paws-rescue@handson.org • Hotline: +880 1819-987654",
    offers: 5,
    createdAt: new Date(Date.now() - 3600000 * 7).toISOString(),
    requester: {
      name: "Fariha Kabir",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Verified Shelter Lead",
      isVerified: true
    },
    createdBy: SEED_USERS[4]
  },
  {
    id: "req-5",
    _id: "req-5",
    title: "Surplus Cooked Banquet Meals (75 Portions) Ready for Fast Distribution",
    description: "Wedding event in Banani has 75 untouched, sealed hot biryani containers. Seeking volunteers with vehicles or bikes to distribute directly to nearby night shelters.",
    category: "food",
    urgencyLevel: "urgent",
    urgencyLabel: "🔴 Time Sensitive — Today",
    distance: "2.1 km away",
    location: "Block E, Banani, Dhaka",
    coordinates: [23.7912, 90.4035],
    contactInfo: "+880 1912-345678 • Banani Community Kitchen",
    offers: 6,
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    requester: {
      name: "Kabir Hossain",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Verified Food Partner",
      isVerified: true
    },
    createdBy: SEED_USERS[3]
  },
  {
    id: "req-6",
    _id: "req-6",
    title: "Recycling Sacks & Community Compost Bin Delivery for Neighborhood Garden",
    description: "Community rooftop farming team needs assistance collecting 10 empty plastic drums and potting soil from Farmgate nursery to Uttara.",
    category: "environment",
    urgencyLevel: "low",
    urgencyLabel: "🟢 Flexible Weekend",
    distance: "3.5 km away",
    location: "Sector 4, Uttara, Dhaka",
    coordinates: [23.8692, 90.3986],
    contactInfo: "green-uttara@handson.org",
    offers: 1,
    createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
    requester: {
      name: "Shakil Anwar",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
      verificationBadge: "✓ Community Verified",
      isVerified: true
    },
    createdBy: SEED_USERS[1]
  }
];

export const SEED_TEAMS: SeedTeam[] = [
  {
    id: "t-1",
    _id: "t-1",
    name: "Green Earth Action Corps",
    description: "Dedicated urban environmental squad pioneering city canal cleanups, native mangrove reforestation, and community plastics upcycling.",
    cause: "Environment",
    avatar: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
    memberCount: 42,
    eventsCount: 18,
    hoursContributed: 385,
    isPublic: true,
    lead: {
      name: "Sarah Rahman",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      role: "Lead Environmentalist"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    ]
  },
  {
    id: "t-2",
    _id: "t-2",
    name: "Surplus Food Redistribution Alliance",
    description: "Mobilizing swift bicycle and van food rescue across Dhaka banquet halls and restaurants, channeling hot meals to verified shelters.",
    cause: "Food & Hunger",
    avatar: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    memberCount: 56,
    eventsCount: 29,
    hoursContributed: 520,
    isPublic: true,
    lead: {
      name: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      role: "Logistics Captain"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
    ]
  },
  {
    id: "t-3",
    _id: "t-3",
    name: "Code & STEM For Every Child",
    description: "Tech engineers, developers, and educators teaching free coding, computational thinking, and robotics to public school students.",
    cause: "Education",
    avatar: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    memberCount: 38,
    eventsCount: 16,
    hoursContributed: 310,
    isPublic: true,
    lead: {
      name: "Arif Chowdhury",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      role: "Lead Educator"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    ]
  },
  {
    id: "t-4",
    _id: "t-4",
    name: "HandsOn Medical Volunteer Corps",
    description: "Volunteer physicians, nurses, and medical students conducting weekend free diagnosis, glucose, BP, and eye clinics in underserved neighborhoods.",
    cause: "Healthcare",
    avatar: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    memberCount: 65,
    eventsCount: 24,
    hoursContributed: 640,
    isPublic: true,
    lead: {
      name: "Dr. Fatima Noor",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      role: "Medical Director"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    ]
  },
  {
    id: "t-5",
    _id: "t-5",
    name: "Rapid Disaster & Flood Response Squad",
    description: "Trained community emergency responders equipped with zodiac boats, water purification kits, and life vests for immediate monsoon relief.",
    cause: "Disaster Relief",
    avatar: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    memberCount: 49,
    eventsCount: 15,
    hoursContributed: 430,
    isPublic: true,
    lead: {
      name: "Tanvir Ahmed",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      role: "Commander"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    ]
  },
  {
    id: "t-6",
    _id: "t-6",
    name: "Paws & Whiskers Animal Welfare",
    description: "Community foster care network, stray animal sterilization campaigns, and vaccination rounds operating across residential sectors.",
    cause: "Animals",
    avatar: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=300&q=80",
    banner: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
    memberCount: 34,
    eventsCount: 12,
    hoursContributed: 260,
    isPublic: true,
    lead: {
      name: "Fariha Kabir",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
      role: "Lead Coordinator"
    },
    memberAvatars: [
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    ]
  }
];

export const SEED_TICKER_ITEMS: SeedTickerItem[] = [
  {
    id: "tick-1",
    type: "checkin",
    icon: "⚡",
    title: "Sarah Rahman verified 4.5 hrs at Dhanmondi Lake Clean-Up",
    timeAgo: "8m ago"
  },
  {
    id: "tick-2",
    type: "aid",
    icon: "🤝",
    title: "Maria Santos fulfilled emergency meal distribution for 75 people",
    timeAgo: "22m ago"
  },
  {
    id: "tick-3",
    type: "team",
    icon: "🌱",
    title: "Green Earth Action Corps crossed 380+ collective volunteer hours",
    timeAgo: "45m ago"
  },
  {
    id: "tick-4",
    type: "checkin",
    icon: "🎉",
    title: "Arif Chowdhury confirmed 18 attendees for Youth Robotics Camp",
    timeAgo: "1h ago"
  },
  {
    id: "tick-5",
    type: "aid",
    icon: "❤️",
    title: "2 O+ blood donors stepped up for Square Hospital emergency request",
    timeAgo: "2h ago"
  },
  {
    id: "tick-6",
    type: "hours",
    icon: "📈",
    title: "HandsOn community reached 5,840+ verified platform hours",
    timeAgo: "Today"
  }
];

// Helper functions for localStorage fallback persistence
const STORAGE_KEYS = {
  EVENTS: "handson_events_v2",
  MUTUAL_AID: "handson_aid_v2",
  TEAMS: "handson_teams_v2",
  TICKETS: "handson_tickets_v2",
  JOINED_EVENTS: "handson_joined_events_v2"
};

export const getStoredEvents = (): SeedEvent[] => {
  if (typeof window === "undefined") return SEED_EVENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(SEED_EVENTS));
      return SEED_EVENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_EVENTS;
  } catch {
    return SEED_EVENTS;
  }
};

export const saveStoredEvents = (events: SeedEvent[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  } catch (e) {
    console.error("Failed to save events to storage", e);
  }
};

export const getStoredMutualAid = (): SeedMutualAid[] => {
  if (typeof window === "undefined") return SEED_MUTUAL_AID;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MUTUAL_AID);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.MUTUAL_AID, JSON.stringify(SEED_MUTUAL_AID));
      return SEED_MUTUAL_AID;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_MUTUAL_AID;
  } catch {
    return SEED_MUTUAL_AID;
  }
};

export const saveStoredMutualAid = (requests: SeedMutualAid[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.MUTUAL_AID, JSON.stringify(requests));
  } catch (e) {
    console.error("Failed to save mutual aid to storage", e);
  }
};

export const getStoredTeams = (): SeedTeam[] => {
  if (typeof window === "undefined") return SEED_TEAMS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEAMS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(SEED_TEAMS));
      return SEED_TEAMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_TEAMS;
  } catch {
    return SEED_TEAMS;
  }
};

export const saveStoredTeams = (teams: SeedTeam[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
  } catch (e) {
    console.error("Failed to save teams to storage", e);
  }
};

export interface VolunteerTicket {
  ticketId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  attendeeName: string;
  attendeeEmail: string;
  category: string;
  issuedAt: string;
  status: "Confirmed" | "Checked In";
}

export const getStoredTickets = (): VolunteerTicket[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TICKETS);
    if (!raw) {
      // Default sample ticket for immediate demo delight
      const demoTicket: VolunteerTicket = {
        ticketId: "HO-8942-TK",
        eventId: "ev-1",
        eventTitle: "Dhanmondi Lakefront Cleanup & Plastic Upcycling Drive",
        eventDate: "Sat, Nov 14, 2026",
        eventTime: "08:30 AM - 12:30 PM",
        eventLocation: "Dhanmondi Lake Amphitheater, Dhaka",
        attendeeName: "Niloy Kumar Mohonta",
        attendeeEmail: "niloy15-13991@diu.edu.bd",
        category: "Environment",
        issuedAt: new Date().toISOString(),
        status: "Confirmed"
      };
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify([demoTicket]));
      return [demoTicket];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const saveStoredTickets = (tickets: VolunteerTicket[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  } catch (e) {
    console.error("Failed to save tickets to storage", e);
  }
};
