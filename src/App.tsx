import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CalculatorPage from './pages/CalculatorPage'
import RamadanCalendarPage from './pages/RamadanCalendarPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ReportAuditPage from './pages/ReportAuditPage'
import NotFoundPage from './pages/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/autophagy-calculator" element={<CalculatorPage />} />
      <Route path="/autophagy-calculator/" element={<CalculatorPage />} />
      <Route path="/ramadan-2027-calendar" element={<RamadanCalendarPage />} />
      <Route path="/ramadan-2027-calendar/" element={<RamadanCalendarPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
      <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
      <Route path="/terms-and-conditions/" element={<TermsConditionsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/contact/" element={<ContactPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/report-audit" element={<ReportAuditPage />} />
      <Route path="/report-audit/" element={<ReportAuditPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
