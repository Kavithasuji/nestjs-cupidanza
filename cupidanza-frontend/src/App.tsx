import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage';
import OrganizerLogin from './pages/organizer/OrganizerLogin';
import OrganizerRegister from './pages/organizer/OrganizerRegister';
import VerifyEmail from './pages/organizer/VerifyEmail';
import BusinessProfile from './pages/organizer/BusinessProfile';
import Dashboard from './pages/organizer/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Organizer Routes */}
        <Route path="/organizer/login" element={<OrganizerLogin />} />
        <Route path="/organizer/register" element={<OrganizerRegister />} />
        <Route path="/organizer/verify-email" element={<VerifyEmail />} />
        <Route path="/organizer/business-profile" element={<BusinessProfile />} />
        <Route path="/organizer/dashboard" element={<Dashboard />} />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
