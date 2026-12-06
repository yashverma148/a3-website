import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useMotion } from './context/MotionContext.jsx'
import GooFilters from './components/ui/GooFilters.jsx'
import Ripple from './components/ui/Ripple.jsx'
import MotionToggle from './components/ui/MotionToggle.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import CareerPage from './pages/CareerPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import AdminInquiriesPage from './pages/AdminInquiriesPage.jsx'
import AdminGuard from './components/admin/AdminGuard.jsx'

export default function App() {
  const location = useLocation()
  const { reduced } = useMotion()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const previousPath = useRef(location.pathname)

  const scrollToHash = (hash) => {
    const id = decodeURIComponent(hash.slice(1))
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      })
    })
  }

  useEffect(() => {
    const pathChanged = previousPath.current !== location.pathname
    previousPath.current = location.pathname
    if (!pathChanged && location.hash) scrollToHash(location.hash)
  }, [location.key, location.pathname, location.hash])

  const onExitComplete = () => {
    if (location.hash) {
      scrollToHash(location.hash)
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    }
  }

  return (
    <>
      {!isAdminRoute && <GooFilters />}
      {!isAdminRoute && <Header />}

      {/* Page transition (Framer Motion): fade + slide between routes */}
      <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -24 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/inquiries" element={<AdminGuard><AdminInquiriesPage /></AdminGuard>} />
            <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <MotionToggle />}
      {!isAdminRoute && <Ripple />}
    </>
  )
}
