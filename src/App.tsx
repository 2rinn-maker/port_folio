import './styles/globals.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomeScrollReset from './components/HomeScrollReset'
import MobileBottomNav from './components/MobileBottomNav'
import { ActiveSectionProvider } from './contexts/ActiveSectionContext'
import ScrollToTopButton from './components/ScrollToTopButton'
import Cursor from './components/Cursor'
import HeroSection from './sections/HeroSection'
import CareerSection from './sections/CareerSection'
import WorkSection from './sections/WorkSection'
import DesignSection from './sections/DesignSection'
import FooterSection from './sections/FooterSection'
import JungangPage from './pages/JungangPage.tsx'
import MagokPage from './pages/MagokPage.tsx'
import HyeonginjaePage from './pages/HyeonginjaePage.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <Routes>
        <Route
          path="/"
          element={
            <ActiveSectionProvider>
              <HomeScrollReset />
              <NavBar />
              <MobileBottomNav />
              <ScrollToTopButton />
              <main className="site-main">
                <HeroSection />
                <CareerSection />
                <WorkSection />
                <DesignSection />
                <FooterSection />
              </main>
            </ActiveSectionProvider>
          }
        />
        <Route path="/work/jungang" element={<JungangPage />} />
        <Route path="/work/magok" element={<MagokPage />} />
        <Route path="/work/hyeonjae" element={<HyeonginjaePage />} />
      </Routes>
    </BrowserRouter>
  )
}
