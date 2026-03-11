import { NavLink } from 'react-router-dom';
import { FiHome, FiBookOpen, FiEdit3, FiGlobe, FiBookmark } from 'react-icons/fi';

function BottomNav() {
  const navItems = [
    { path: '/', icon: <FiHome />, label: 'முகப்பு' },
    { path: '/study', icon: <FiBookOpen />, label: 'படிப்பு' },
    { path: '/test', icon: <FiEdit3 />, label: 'தேர்வு' },
    { path: '/current-affairs', icon: <FiGlobe />, label: 'செய்திகள்' },
    { path: '/bookmarks', icon: <FiBookmark />, label: 'புக்மார்க்' },
  ];

  return (
    <div className="bg-darkBg/90 backdrop-blur-xl border-t border-glass px-2 pb-safe pt-2 flex justify-between items-center shadow-[0_-8px_32px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full py-2 px-1 transition-all duration-300 ${
              isActive ? 'text-primary' : 'text-textSecondary hover:text-white'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div
                className={`text-2xl mb-1 transition-transform duration-300 ${
                  isActive ? '-translate-y-1 drop-shadow-[0_0_8px_rgba(255,107,0,0.8)]' : ''
                }`}
              >
                {item.icon}
              </div>
              <span className={`text-[10px] font-tamil transition-all ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
              {/* Active Indicator Dot */}
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-primary mt-1 absolute bottom-1 shadow-[0_0_5px_#FF6B00]"></div>
              )}
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}

export default BottomNav;
