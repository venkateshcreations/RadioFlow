# 📻 RadioFlow

**RadioFlow** is a modern digital radio station web application built with React + TypeScript + Vite.

![RadioFlow Preview](https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=1200&q=80)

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

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/radioflow.git
cd radioflow

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── audio-player/     # Live streaming player
│   ├── navigation/       # Sidebar + mobile nav
│   ├── chat/             # Live chat panel
│   └── polls/            # Voting polls
├── pages/
│   ├── home/             # Landing page
│   ├── live/             # Full-screen live player
│   ├── schedule/         # Programme schedule
│   ├── shows/            # Show library
│   ├── dj/               # DJ profiles & dashboard
│   └── admin/            # Admin analytics & management
├── layouts/              # App layout wrapper
├── store/                # Zustand global state
├── types/                # TypeScript interfaces
├── utils/                # Mock data & helpers
└── styles/               # Global CSS
```

## 🗺️ Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, featured shows, DJ highlights |
| `/live` | Live player with visualizer, chat, song requests |
| `/schedule` | Daily/weekly programme guide |
| `/shows` | Full show library with search/filter |
| `/djs` | DJ profiles and social links |
| `/dj-dashboard` | DJ broadcast control panel |
| `/admin` | Admin panel with analytics & management |

## 🔮 Roadmap

- [ ] Real HLS.js stream integration
- [ ] WebSocket live chat & listener count
- [ ] Firebase/Supabase backend
- [ ] Push notifications for show reminders
- [ ] PWA support for background audio
- [ ] AI DJ automation
- [ ] AI music recommendations

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with ❤️ for radio lovers everywhere.
