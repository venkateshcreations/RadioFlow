# RadioFlow — User Experience (UX) Document

## 🎧 Overview
**RadioFlow** is a modern, cyber‑punk–inspired digital radio station web app built with React + TypeScript + Vite. It is designed around three main user roles:

- **Listener** (primary): tune in, chat, vote, browse shows, and access live content.
- **DJ** (broadcaster): manage the broadcast session, handle song requests, and interact with listeners.
- **Admin** (station operator): monitor analytics, manage shows/DJs, and configure station settings.

The app is built with mock data and client-side state; it simulates a live broadcast experience (e.g., fluctuating listener count, live chat, and polling) while remaining fully frontend.

---

## ✨ Features

- 🎵 **Live Streaming Player** — Audio player with visualizer, volume control, and reconnect logic
- 📅 **Show Scheduling** — Daily/weekly programme schedule with reminders
- 🎤 **DJ Profiles** — Rich DJ profiles with bios, shows, and social links
- 💬 **Live Chat** — Real-time listener chat with emoji reactions
- 🗳️ **Live Polls** — Interactive voting during shows
- 🎶 **Song Requests** — Submit and manage song requests with DJ approval
- 🎛️ **DJ Dashboard** — Full broadcast control panel for DJs
- 📊 **Admin Panel** — Station analytics, show management, and settings
- 🌑 **Dark Neon Theme** — Cyberpunk-inspired aesthetic with purple/cyan palette

## 🚀 Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS + Custom CSS
- **State Management:** Zustand
- **Charts:** Recharts
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Fonts:** Poppins, Inter, Space Grotesk (Google Fonts)

---

## 🚀 Core Experience Flow (Listener)

### 1) Landing & Orientation (Home)
- **First impression:** Hero section with live “ON AIR NOW” badge, live listener count, and CTA to tune in.
- **Key actions:**
  - Tap **Tune In Live** to start the stream.
  - Explore **Top Global Stations** (fetches real stations via `radio-browser-api`).
  - Preview **Resident DJs** and **Coming Up** schedule.

### 2) Listening (Live Page)
- **Primary goal:** consume live audio and interact.
- **Key UI elements:**
  - Large cover art + animated visualizer.
  - Play/pause, volume, and mute controls.
  - Active listener count + live badge.
  - **Song request input** (simulated message sending).
  - **Poll card** widget (interactive voting).
  - Share buttons (no backend, UI only).

### 3) Discovering Content
- **Shows Page:** Browse catalog of shows with filters (category, search). Hover play button triggers playback state.
- **Schedule Page:** View daily/weekly schedule with day selector & reminder toggles.
- **DJs Page:** Explore DJ profiles, read bios, and expand to see their shows.

---

## 🧑‍🎤 DJ Experience (DJ Dashboard)

### Goals
- Control live broadcast state.
- Manage song requests and chat.
- Oversee playlist queue and announcements.

### Key Screens
- **Broadcast toggle:** “Go Live” / “End Broadcast” button changes broadcasting state and reveals a live status banner.
- **Live controls:** play/pause, skip, volume slider, and currently playing track info.
- **Song Requests:** Approve / reject incoming requests.
- **Announcements:** Compose and broadcast messages (simulated with a local history list).
- **Tabs:** Switch between Playlist, Requests, and Chat for focus.

---

## 🧠 Admin Experience

### Goals
- Monitor station analytics.
- Manage content (shows, DJs).
- Configure theme and basic station settings.

### UI Sections
- **Overview Tab:** KPI cards, charts (listeners over time, device breakdown, popular shows).
- **Shows Tab:** View/edit shows list (mock data); supports actions like edit/delete (UI only).
- **DJs Tab:** Manage DJ roster, see on‑air status, and edit them.
- **Settings Tab:** Update station fields and change the app theme.

---

## 🔥 Global UI Patterns & Persistent Features

### Navigation
- **Desktop:** persistent left sidebar with links to each major section.
- **Mobile:** top header + slide‑in drawer menu.
- **Active state:** highlighted nav item with gradient background.

### Persistent Components
- **Audio Player:** sticky bottom player with stream controls and track info.
- **Chat Panel:** floating chat UI available on all pages (panel likely toggles open/closed). Default behavior is to show messages and unread count.

### Theming
- `theme` state (neon/crimson/emerald) controls CSS variables via `document.documentElement.dataset.theme`. This drives the neon cyber‑punk palette.

---

## 🧩 Data & State (What’s Real vs Mock)

### Real-ish data
- **Stations:** fetched from `radio-browser-api` via `utils/radioApi.ts`.
- **Listener count:** simulated with random updates in `App.tsx`.

### Mock data
- Shows, DJs, schedule, requests, polls, analytics, chat messages are all mocked in `utils/mockData.ts`.
- Core interactive features (requests, reminders, theme switching) are stored in Zustand app state only.

---

## ✅ Main Components (Top-level)

- `Layout` — wraps pages and renders sidebar, player, chat.
- `Navigation` — responsive nav, active highlight, mini now‑playing preview.
- `AudioPlayer` — persistent audio playback and stream controls.
- `ChatPanel` — live chat interface (UI only).
- `PollCard` — voting widget used on the Live page.


---

## 🚧 Next Steps & UX Opportunities

1. **Real-time backend integration** (WebSockets/Firebase) for chat, poll voting, requests, and live listeners.
2. **Persistent user accounts** (login flow, profiles, saved reminders).
3. **Improved accessibility** (ARIA labels, keyboard navigation, contrast checks).
4. **PWA support** (background playback, offline caching, push notifications).
5. **More granular feedback** (toasts, success states, error handling for fetch failures).

---

## 📌 Where to Look for Key Code Paths

- Navigation + layout: `src/components/navigation/Navigation.tsx`, `src/layouts/Layout.tsx`
- Audio player: `src/components/audio-player/AudioPlayer.tsx`
- Chat: `src/components/chat/ChatPanel.tsx`
- Global state: `src/store/index.ts`
- Mock data: `src/utils/mockData.ts`

---

