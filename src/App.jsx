import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Study from './pages/Study';
import TopicStudy from './pages/TopicStudy';
import Test from './pages/Test';
import TestPlayer from './pages/TestPlayer';
import TestResult from './pages/TestResult';
import CurrentAffairs from './pages/CurrentAffairs';
import PYQ from './pages/PYQ';
import Bookmarks from './pages/Bookmarks';
import Forum from './pages/Forum';
import GamificationDash from './pages/GamificationDash';
import Admin from './pages/Admin';
import Revision from './pages/Revision';
import Login from './pages/Login';
import ProfileParams from './pages/ProfileParams';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          {/* Animated Background Mesh */}
          <div className="bg-mesh" />
          
          <div className="flex h-screen w-full overflow-hidden text-textPrimary selection:bg-primary/30">
            {/* Desktop Sidebar (Hidden on mobile) */}
            <div className="hidden md:block w-64 flex-shrink-0 z-20">
               <Sidebar />
            </div>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0 relative z-10">
              <Routes>
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/setup-profile" element={<ProfileParams />} />
                
                {/* App Main Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/study" element={<Study />} />
                <Route path="/study/:subject/:topicId" element={<TopicStudy />} />
                <Route path="/test" element={<Test />} />
                <Route path="/test/play" element={<TestPlayer />} />
                <Route path="/test/result" element={<TestResult />} />
                <Route path="/current-affairs" element={<CurrentAffairs />} />
                <Route path="/pyq" element={<PYQ />} />
                <Route path="/bookmarks" element={<Bookmarks />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/revision" element={<Revision />} />
                
                {/* Gamification Routes */}
                <Route path="/gamification/*" element={<GamificationDash />} />
                
                {/* Admin Route */}
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </main>

            {/* Mobile Bottom Navigation (Hidden on desktop) */}
            <div className="md:hidden fixed bottom-0 left-0 w-full z-20">
               <BottomNav />
            </div>
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
