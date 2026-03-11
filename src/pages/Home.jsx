import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiBookOpen, FiEdit3, FiGlobe, 
  FiClock, FiBookmark, FiMessageSquare,
  FiPlayCircle
} from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Floating Grid Tiles Data
  const dashboardTiles = [
    { id: 1, title: 'படிப்பு', desc: 'பாடத்திட்ட பொருளடக்கம்', icon: <FiBookOpen />, color: 'from-blue-500 to-cyan-400', path: '/study' },
    { id: 2, title: 'தேர்வு', desc: 'Mock Tests & Quizzes', icon: <FiEdit3 />, color: 'from-orange-500 to-yellow-400', path: '/test' },
    { id: 3, title: 'நடப்பு நிகழ்வுகள்', desc: 'தினசரி செய்திகள்', icon: <FiGlobe />, color: 'from-emerald-500 to-teal-400', path: '/current-affairs' },
    { id: 4, title: 'கடந்த ஆண்டு வினாக்கள்', desc: 'PYQ Archive', icon: <FiClock />, color: 'from-purple-500 to-pink-400', path: '/pyq' },
    { id: 5, title: 'புக்மார்க்', desc: 'சேமித்த குறிப்புகள்', icon: <FiBookmark />, color: 'from-red-500 to-rose-400', path: '/bookmarks' },
    { id: 6, title: 'கலந்துரையாடல்', desc: 'சந்தேகங்கள் & விடைகள்', icon: <FiMessageSquare />, color: 'from-indigo-500 to-blue-500', path: '/forum' },
  ];

  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  if (!user) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="font-tamil text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-textSecondary">
            வணக்கம், {user.displayName}! <span className="inline-block animate-bounce origin-bottom">🔥</span>
          </h1>
          <p className="text-primary font-bold mt-1 tracking-wide">
            {user.streak_count} நாள் தொடர்ச்சி  |  {user.total_points} புள்ளிகள்
          </p>
        </div>

        {/* Smart Resume Action */}
        <button 
          onClick={() => navigate('/study')}
          className="flex items-center gap-3 bg-glass border border-primary/30 rounded-xl p-3 hover:bg-primary/20 hover:border-primary transition-all duration-300 group"
        >
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
            <FiPlayCircle className="text-xl text-primary group-hover:text-white" />
          </div>
          <div className="text-left">
            <p className="text-xs text-textSecondary font-tamil">நீங்கள் நிறுத்திய இடத்திலிருந்து தொடரவும்</p>
            <p className="font-bold text-sm text-white font-tamil truncate max-w-[150px]">பொது தமிழ் - இலக்கணம்</p>
          </div>
        </button>
      </motion.div>

      {/* Main Grid Options */}
      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8"
      >
        {dashboardTiles.map((tile) => (
          <motion.div key={tile.id} variants={itemVars}>
            <GlassCard 
              onClick={() => navigate(tile.path)}
              className="p-5 md:p-6 h-full flex flex-col justify-between group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tile.color} flex items-center justify-center text-white text-2xl mb-4 shadow-lg transform group-hover:-translate-y-2 group-hover:scale-110 transition-all duration-300`}>
                {tile.icon}
              </div>
              <div>
                <h3 className="font-tamil font-bold text-lg md:text-xl text-white mb-1">{tile.title}</h3>
                <p className="text-xs md:text-sm text-textSecondary font-medium">{tile.desc}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom section (Progress + Leaderboard Preview) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-24 md:pb-6">
        {/* Progress Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="p-6 h-full flex items-center gap-6">
            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
              {/* Fake SVG Circle progress */}
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-darkBg border-glass" />
                <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="250" strokeDashoffset="175" className="text-success transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="font-bold text-xl text-white">30%</span>
              </div>
            </div>
            <div>
              <h3 className="font-tamil font-bold text-lg text-white mb-1">ஒட்டுமொத்த வளர்ச்சி</h3>
              <p className="text-sm text-textSecondary mb-3">15/50 தலைப்புகள் முடிக்கப்பட்டது</p>
              <button 
                onClick={() => navigate('/study')}
                className="text-xs bg-darkBg text-white px-3 py-1.5 rounded border border-glass hover:border-success transition-colors font-tamil"
              >
                மேலும் பார்க்க →
              </button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Leaderboard Shortcut */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.4 }}
        >
          <GlassCard className="p-6 h-full border-secondary/20 relative overflow-hidden group hover:border-secondary/50 cursor-pointer" onClick={() => navigate('/gamification')}>
            <div className="absolute -right-4 -bottom-4 text-secondary/5 text-[120px] pointer-events-none group-hover:scale-110 transition-transform">
               <FiAward />
            </div>
            <div className="flex justify-between items-center mb-4 relative z-10">
              <h3 className="font-tamil font-bold text-lg text-secondary flex items-center gap-2">
                <FiAward /> வாராந்திர தரவரிசை
              </h3>
              <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">Top 3</span>
            </div>
            
            <div className="space-y-3 relative z-10">
              {[
                { name: 'கார்த்திக் S', district: 'சென்னை', points: 1250, medal: '🥇' },
                { name: 'பிரியா K', district: 'மதுரை', points: 1100, medal: '🥈' },
                { name: 'வினதாள் மாணவர்', district: 'சென்னை', points: 120, medal: '🏆' }, // Mock current user
              ].map((p, i) => (
                <div key={i} className={`flex items-center justify-between p-2 rounded-lg ${i === 2 ? 'bg-primary/20 border border-primary/30' : 'bg-darkBg/50'}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{p.medal}</span>
                    <div>
                      <p className="font-tamil font-bold text-sm text-white">{p.name}</p>
                      <p className="text-[10px] text-textSecondary">{p.district}</p>
                    </div>
                  </div>
                  <span className="font-bold text-primary font-mono">{p.points} pt</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

    </div>
  );
}

export default Home;
