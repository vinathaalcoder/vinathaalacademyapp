import { NavLink } from 'react-router-dom';
import { 
  FiHome, FiBookOpen, FiEdit3, FiGlobe, 
  FiClock, FiBookmark, FiMessageSquare, 
  FiAward, FiSettings, FiLogOut, FiLayers 
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

function Sidebar() {
  const { user, logout } = useAuth();
  
  const navLinks = [
    { path: '/', icon: <FiHome />, label: 'முகப்பு' },
    { path: '/study', icon: <FiBookOpen />, label: 'படிப்பு' },
    { path: '/test', icon: <FiEdit3 />, label: 'தேர்வு' },
    { path: '/current-affairs', icon: <FiGlobe />, label: 'நடப்பு நிகழ்வுகள்' },
    { path: '/pyq', icon: <FiClock />, label: 'கடந்த ஆண்டு வினாக்கள்' },
    { path: '/bookmarks', icon: <FiBookmark />, label: 'புக்மார்க்' },
    { path: '/revision', icon: <FiLayers />, label: 'திருப்புதல்' },
    { path: '/forum', icon: <FiMessageSquare />, label: 'கலந்துரையாடல்' },
    { path: '/gamification', icon: <FiAward />, label: 'லீடர்போர்டு' },
  ];

  return (
    <div className="h-full bg-darkBg border-r border-glass flex flex-col pt-6">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(255,107,0,0.5)]">
          V
        </div>
        <div>
          <h1 className="font-heading font-bold text-lg text-white tracking-wide">VINATHAAL</h1>
          <p className="font-tamil text-xs text-primary -mt-1">அகாடமி</p>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-tamil ${
                isActive
                  ? 'bg-primary/20 text-primary border border-primary/30 shadow-[inset_0_0_10px_rgba(255,107,0,0.2)]'
                  : 'text-textSecondary hover:bg-glass hover:text-white'
              }`
            }
          >
            <span className="text-xl">{link.icon}</span>
            <span className="text-sm font-medium">{link.label}</span>
          </NavLink>
        ))}

        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-tamil mt-4 ${
                isActive
                  ? 'bg-error/20 text-error border border-error/30'
                  : 'text-textSecondary hover:bg-glass hover:text-white'
              }`
            }
          >
            <span className="text-xl"><FiSettings /></span>
            <span className="text-sm font-medium">நிர்வாகம் (Admin)</span>
          </NavLink>
        )}
      </nav>

      {/* Profile / Logout */}
      {user && (
        <div className="p-4 border-t border-glass">
          <div className="glass-card p-3 flex items-center gap-3 cursor-pointer hover:border-error/50 group" onClick={logout}>
            <div className="w-10 h-10 rounded-full bg-glass flex items-center justify-center text-white group-hover:bg-error/20 transition-colors">
              <FiLogOut className="group-hover:text-error transition-colors" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="font-tamil font-semibold text-sm truncate">{user.displayName}</p>
              <p className="text-xs text-textSecondary truncate">{user.vinaathal_id}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
