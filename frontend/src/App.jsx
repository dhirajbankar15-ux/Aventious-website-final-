import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import AventiousFooter from './components/AventiousFooter'
import CursorSpotlight from './components/CursorSpotlight'
import LightningEffect from './components/LightningEffect'
import MarqueeBar from './components/MarqueeBar'
import ScrollToTop from './components/ScrollToTop'
import { ThemeProvider } from './contexts/ThemeContext'
import GlobalStyles from './styles/GlobalStyles'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import AiAgents from './pages/AiAgents'
import AppDevelopment from './pages/AppDevelopment'
import CrmSolutions from './pages/CrmSolutions'
import HrApplication from './pages/HrApplication'
import LeadGeneration from './pages/LeadGeneration'
import DigitalMarketing from './pages/DigitalMarketing'
import SaasSolutions from './pages/SaasSolutions'
import WebsiteBuilding from './pages/WebsiteBuilding'
import WhyAventious from './pages/WhyAventious'
import Admin from './pages/Admin'

function App() {
  const location = useLocation();
  
  return (
    <ThemeProvider>
      <GlobalStyles />
      <div className="min-h-screen bg-black text-white overflow-hidden relative">
        <Navbar />
        <main>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/ai-agents" element={<AiAgents />} />
            <Route path="/app-development" element={<AppDevelopment />} />
            <Route path="/crm-solutions" element={<CrmSolutions />} />
            <Route path="/hr-application" element={<HrApplication />} />
            <Route path="/lead-generation" element={<LeadGeneration />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/saas-solutions" element={<SaasSolutions />} />
            <Route path="/website-building" element={<WebsiteBuilding />} />
            <Route path="/why-aventious" element={<WhyAventious />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        {location.pathname === '/contact' && <AventiousFooter />}
      </div>
    </ThemeProvider>
  )
}

export default App
