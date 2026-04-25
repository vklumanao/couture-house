import { useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { Route, Routes, useLocation } from "react-router-dom"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import AboutPage from "./pages/AboutPage"
import BridalPage from "./pages/BridalPage"
import CollectionsPage from "./pages/CollectionsPage"
import ContactPage from "./pages/ContactPage"
import FormalPage from "./pages/FormalPage"
import HomePage from "./pages/HomePage"
import PageantPage from "./pages/PageantPage"

function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="app-shell min-h-screen bg-ivory">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/bridal" element={<BridalPage />} />
          <Route path="/formal" element={<FormalPage />} />
          <Route path="/pageant" element={<PageantPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default App
