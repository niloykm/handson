# HandsOn v2.0 — Civic Tech & Volunteer Platform Production Overhaul (`plan.md`)

**Application:** HandsOn — Volunteer & Event Management Platform (`handsoncom.vercel.app`)[cite: 1]  
**Objective:** Eliminate AI-template redundancies, fix empty API grid states, integrate interactive map discovery, add rich event thumbnails & instant ticket generation, and ensure every route works seamlessly for recruiters and users today.

---

## 1. Critical Bugs & UX Flaws to Fix Immediately

1. **Populate Empty Homepage & Catalog Grids (`Upcoming Opportunities` & `Direct Mutual Aid`):**
   - Currently, when the backend API is cold or returns empty arrays, the 3-card grids on `/` render empty `<div></div>` blocks.
   - Create a strongly-typed, realistic fallback dataset (`src/data/mockHandsOnData.ts`) containing:
     - **9 Volunteer Events** (with high-res Unsplash community/environmental/education thumbnails, coordinates for Leaflet map pins, date/time, location, organizer avatar, spots filled/total capacity, and category tags).
     - **6 Mutual Aid Requests** (with urgency badges: `Critical`, `Medium`, `Low`, neighborhood distance e.g. `0.8 km away`, requester profile, and a working `"Offer Help"` modal).
     - **6 Volunteer Teams** (with member avatars, total hours logged, impact focus, and `"Join Team"` action).
   - Ensure the data fetching layer gracefully falls back to this seed dataset if the API fails, times out, or returns `0` items.

2. **Fix Contradictory Hero & Banner Statistics:**
   - Remove the duplicate stats section right below the Hero (`2,400+ Active Volunteers / 15,000+ Hours Donated / 450+ Impact Projects`) which contradicts the Hero stats (`1.2k+ Events Held / 5k+ Hours Logged`).
   - Replace the duplicate banner with a sleek **Live Community Pulse Ticker** showing recent volunteer signups, verified hours logged, and active neighborhood drives.

3. **Fix Dead Links & Add 1-Click Recruiter Demo Login:**
   - Remove dead `#` hrefs in the footer (`Privacy`, `Terms`, `Twitter / X`) or wire them to clean modal/info views.
   - On `/login`, `/signup`, and `/dashboard`, add a prominent **"⚡ 1-Click Demo Login (Explore as Organizer / Volunteer)"** so recruiters from your portfolio can immediately test authenticated features (Event creation, QR/Automated Ticket generation, Chart.js Impact Analytics, and Team Chat)[cite: 1].

---

## 2. Visual & Interactive Upgrade ("Luma + Airbnb + Linear for Social Impact")

### A. Rich Event Cards (`EventCard.tsx`)
Every event card in `/events` and the `/` homepage must display:
1. **16:9 High-Resolution Event Thumbnail:** Curated community action photography with subtle dark gradient overlay.
2. **Top Overlay Pills:**
   - Top-Left: Category Badge (`🌱 Environment`, `🍲 Food Drive`, `📚 Youth Tutoring`, `🏥 Disaster Relief`)
   - Top-Right: Date & Time Pill (`Sat, Nov 14 • 9:00 AM`)
3. **Capacity Progress Bar:** Visual progress bar showing `18 / 25 Volunteers Joined` + stacked mini-avatars of registered volunteers.
4. **Organizer & Location Row:** Organizer avatar + verified checkmark + clickable neighborhood pin (`Dhanmondi Lake, Dhaka • 1.2 km`).
5. **Interactive Action:** Clicking `"Join & Get Ticket"` opens an **Instant Volunteer Registration & Ticket Modal** displaying a downloadable/printable QR Volunteer Pass[cite: 1].

### B. Interactive Leaflet Neighborhood Map (`MapExplorer.tsx`)
Since `leaflet@1.9.4` is already loaded in the app:
- Add a **"🗺️ Map View / Grid View"** toggle on `/events` (and an embedded interactive map preview section on `/`).
- Plot custom markers for all events and mutual aid requests so users can click a pin and RSVP directly from the map popup.

### C. Mutual Aid Cards (`MutualAidCard.tsx`)
- Replace empty placeholder divs with structured cards showing:
  - Urgency Indicator (`🔴 Urgent — Needed Today` vs `🟡 This Week`)
  - Request Title & Description (e.g., *"Need 2 volunteers to help distribute 150 warm meals near Farmgate station"*)
  - Verification badge (`✓ Phone & ID Verified`)
  - Working **"👋 Offer a Helping Hand"** button that opens a quick response drawer.

---

## 3. Route-by-Route Verification Checklist

1. **`/` (Landing & Feed):** Unified hero metrics, populated 3-card Featured Events grid with thumbnails, populated 3-card Mutual Aid grid, interactive neighborhood map preview, and live activity feed.
2. **`/events` (Events Directory):** Search bar, category filter pills, Map/Grid view toggle, and 9 rich event cards with working `"Get Volunteer Ticket"` modals[cite: 1].
3. **`/community-help` (Mutual Aid Hub):** Filterable board of community requests + a working `"Post a Request"` modal that appends new requests to local state/storage immediately.
4. **`/teams` (Volunteer Teams):** Grid of local squads with member counts, leaderboards, and instant `"Join Squad"` toggles.
5. **`/dashboard` (Impact & Chart.js Analytics):** Accessible via 1-Click Demo mode; displays verified volunteer hours, upcoming registered tickets, and real-time Chart.js impact visualizations[cite: 1].
6. **`/chat` & `/support`:** Clean community channel interface with seeded realistic messages among team organizers so `/chat` never looks dead or broken.