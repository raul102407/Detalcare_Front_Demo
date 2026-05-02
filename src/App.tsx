import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import BookingScreen from './screens/BookingScreen';
import AppointmentsScreen from './screens/AppointmentsScreen';
import RegistrationScreen from './screens/RegistrationScreen';
import LiveStreamScreen from './screens/LiveStreamScreen';

function AppContent() {
  const location = useLocation();
  const isLiveStream = location.pathname.startsWith('/live');
  const isRegistration = location.pathname === '/registration';

  // Determine header title based on route
  const getHeaderTitle = () => {
    switch (location.pathname) {
      case '/': return 'DentalCare';
      case '/profile': return '我的个人中心';
      case '/booking': return '预约挂号';
      case '/appointments': return '预约列表';
      case '/registration': return '患者注册';
      default: return 'DentalCare';
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {!isLiveStream && (
        <Header 
          title={getHeaderTitle()} 
          showBack={location.pathname !== '/' && location.pathname !== '/profile' && location.pathname !== '/booking'} 
        />
      )}
      
      <main className={!isLiveStream ? "pt-14" : ""}>
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/booking" element={<BookingScreen />} />
            <Route path="/appointments" element={<AppointmentsScreen />} />
            <Route path="/registration" element={<RegistrationScreen />} />
            <Route path="/live/:id" element={<LiveStreamScreen />} />
          </Routes>
        </AnimatePresence>
      </main>

      {!isLiveStream && !isRegistration && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
