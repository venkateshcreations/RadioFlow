import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import HomePage from './pages/home/HomePage'
import LivePage from './pages/live/LivePage'
import SchedulePage from './pages/schedule/SchedulePage'
import ShowsPage from './pages/shows/ShowsPage'
import DJsPage from './pages/dj/DJsPage'
import DJDashboardPage from './pages/dj/DJDashboardPage'
import AdminPage from './pages/admin/AdminPage'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/shows" element={<ShowsPage />} />
          <Route path="/djs" element={<DJsPage />} />
          <Route path="/dj-dashboard" element={<DJDashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
