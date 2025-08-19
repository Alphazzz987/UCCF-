import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HeaderUpper from './components/HeaderUpper';
import Home from './pages/Home';
import About from './pages/About/About';
import Media from './pages/Media/Media';
import Gallery from './pages/Gallery/Gallery';
import Contact from './pages/Contact/Contact';
import Volunteers from './pages/Volunteers/Volunteers';
import Donate from './pages/Donate/Donate';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import HomePage from './pages/Admin/HomePage';
import AboutPage from './pages/Admin/AboutPage';
import DonatePage from './pages/Admin/DonatePage';
import UsersPage from './pages/Admin/UsersPage';
import MediaPage from './pages/Admin/MediaPage';
import ProgramsPage from './pages/Admin/ProgramsPage';
import GalleryPage from './pages/Admin/GalleryPage';
import ContactPage from './pages/Admin/ContactPage';
import HeroSectionPage from './pages/Admin/HeroSectionPage';
import SuccessStoriesPage from './pages/Admin/SuccessStoriesPage';
import ChildSponsorshipProgram from './pages/Programs/ChildSponsorshipProgram';
import WomenEmpowerment from './pages/Programs/WomenEmpowerment';
import MedicalCamps from './pages/Programs/MedicalCamps';
import ScholarshipProgram from './pages/Programs/ScholarshipProgram';
import ELearningClasses from './pages/Programs/ELearningClasses';
import CommunityDevelopment from './pages/Programs/CommunityDevelopment';

import { 
  navigationItems,
  contactInfo,
  programs
} from './data/mockData';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-800">
        <Routes>
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/home" element={<HomePage />} />
          <Route path="/admin/about" element={<AboutPage />} />
          <Route path="/admin/donate" element={<DonatePage />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/media" element={<MediaPage />} />
          <Route path="/admin/programs" element={<ProgramsPage />} />
          <Route path="/admin/gallery" element={<GalleryPage />} />
          <Route path="/admin/contact" element={<ContactPage />} />
          <Route path="/admin/hero" element={<HeroSectionPage />} />
          <Route path="/admin/success-stories" element={<SuccessStoriesPage />} />
          <Route
            path="*"
            element={
              <>
                <HeaderUpper 
                  logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png"
                  email={contactInfo.email}
                  phone={contactInfo.phone}
                />
                <Navigation 
                  logo="https://unweanedchildcarefoundation.org/wp-content/uploads/2022/07/uccf-logo.png" 
                  items={navigationItems} 
                />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/media" element={<Media />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/volunteers" element={<Volunteers />} />
                  <Route path="/contact-us" element={<Contact />} />
                  <Route path="/our-volunteers" element={<Volunteers />} />
                  <Route path="/donate" element={<Donate />} />
                  <Route path="/programs/education" element={<ChildSponsorshipProgram />} />
                  <Route path="/programs/women" element={<WomenEmpowerment />} />
                  <Route path="/programs/medical" element={<MedicalCamps />} />
                  <Route path="/programs/scholarship" element={<ScholarshipProgram />} />
                  <Route path="/programs/elearning" element={<ELearningClasses />} />
                  <Route path="/programs/community" element={<CommunityDevelopment />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;