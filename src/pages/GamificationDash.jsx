import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiTrendingUp, FiStar, FiZap, FiTarget, FiActivity } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/ui/Card';

const mockLeaderboard = [
  { rank: 1, name: "கார்த்திக் S", district: "சென்னை", points: 2850, streak: 45, medal: "🥇" },
  { rank: 2, name: "பிரியா K", district: "மதுரை", points: 2720, streak: 30, medal: "🥈" },
  { rank: 3, name: "விஜய் M", district: "கோயம்புத்தூர்", points: 2100, streak: 12, medal: "🥉" },
  { rank: 4, name: "அனிதா N", district: "திருச்சி", points: 1950, streak: 8, medal: "4" },
  { rank: 5, name: "சுரேஷ் K", district: "சேலம்", points: 1800, streak: 5, medal: "5" },
  { rank: 12, name: "வினதாள் மாணவர்", district: "கன்னியாகுமரி", points: 950, streak: 2, medal: "12", isCurrent: true }, // Current user mock position
];

function GamificationDash() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('leaderboard');

  const badges = [
    { title: "வரலாற்று வீரன்", desc: "வரலாறு முழுதும் படித்தவர்", icon: "🏛️", locked: false, color: "text-amber-500" },
    { title: "அரசியல் அரசன்", desc: "அரசியல் அமைப்பு நிபுணர்", icon: "👑", locked: false, color: "text-purple-500" },
    { title: "கணித மேதை", desc: "கணித தேர்வுகளில் 90%+", icon: "🧮", locked: true, color: "text-slate-500" },
    { title: "7 நாள் போர்வீரன்", desc: "தொடர்ந்து 7 நாட்கள் படிப்பு", icon: "🔥", locked: false, color: "text-red-500" },
    { title: "PYQ நிபுணர்", desc: "அனைத்து பழைய வினாக்களும்", icon: "⭐", locked: true, color: "text-slate-500" },
    { title: "வேக வேட்டையாளர்", desc: "90 வினாடிகளில் தேர்வு", icon: "⚡", locked: true, color: "text-slate-500" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pb-24 md:pb-8 pt-6">
      
      {/* Top Banner Stats */}
      <GlassCard className="p-6 md:p-8 mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30 relative overflow-hidden">
         <div className="absolute right-0 top-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full"></div>
         
         <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-primary p-1 shrink-0 relative">
               <div className="w-full h-full rounded-full bg-darkBg flex items-center justify-center font-bold text-3xl text-white">
                 V
               </div>
               <div className="absolute -bottom-2 -right-2 bg-success text-darkBg text-xs font-bold px-2 py-1 rounded-full border-2 border-darkBg">
                 Rank 12
               </div>
            </div>

            <div className="text-center md:text-left flex-1">
               <h1 className="font-tamil text-2xl md:text-3xl font-bold text-white mb-2">{user?.displayName || 'மாணவர்'}</h1>
               <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-tamil">
                 <span className="flex items-center gap-1 text-primary font-bold"><FiStar /> {user?.total_points || 950} புள்ளிகள்</span>
                 <span className="flex items-center gap-1 text-secondary font-bold"><FiZap /> {user?.streak_count || 2} நாட்கள் தொடர்ச்சி</span>
                 <span className="flex items-center gap-1 text-success font-bold"><FiTarget /> Level 4</span>
               </div>
            </div>

            <button className="bg-gradient-to-r from-primary to-secondary text-darkBg font-bold font-tamil px-6 py-3 rounded-xl hover:shadow-[0_0_20px_rgba(255,107,0,0.5)] transition-all animate-pulse">
               ⚔️ 1v1 போட்டி போடு
            </button>
         </div>
      </GlassCard>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-6 border-b border-glass pb-1">
         <button 
           onClick={() => setActiveTab('leaderboard')}
           className={`font-tamil font-bold pb-2 border-b-2 transition-all px-2 ${activeTab === 'leaderboard' ? 'text-primary border-primary' : 'text-textSecondary border-transparent'}`}
         >
           தரவரிசைப் பட்டியல்
         </button>
         <button 
           onClick={() => setActiveTab('badges')}
           className={`font-tamil font-bold pb-2 border-b-2 transition-all px-2 ${activeTab === 'badges' ? 'text-primary border-primary' : 'text-textSecondary border-transparent'}`}
         >
           பதக்கங்கள் ({badges.filter(b => !b.locked).length})
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-4">
           {activeTab === 'leaderboard' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
               <div className="flex justify-end mb-4 gap-2">
                 <button className="text-xs font-tamil bg-primary text-white border border-primary px-3 py-1 rounded-full">இந்த வாரம்</button>
                 <button className="text-xs font-tamil bg-glass text-textSecondary border border-glass px-3 py-1 rounded-full">எல்லா நேரமும்</button>
               </div>

               {mockLeaderboard.map((user, i) => (
                 <GlassCard 
                   key={i} 
                   className={`p-4 flex items-center justify-between transition-transform hover:-translate-y-1 ${user.isCurrent ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(255,107,0,0.1)]' : ''}`}
                 >
                    <div className="flex items-center gap-4">
                       <div className={`w-8 h-8 flex items-center justify-center font-bold text-lg ${i < 3 ? '' : 'text-textSecondary'}`}>
                         {user.medal}
                       </div>
                       <div className="w-10 h-10 rounded-full bg-darkBg border border-glass flex items-center justify-center text-textSecondary font-bold shrink-0">
                         {user.name[0]}
                       </div>
                       <div>
                         <p className="font-tamil font-bold text-white text-sm md:text-base flex items-center gap-2">
                           {user.name} {user.isCurrent && <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">நீங்கள்</span>}
                         </p>
                         <p className="font-tamil text-xs text-textSecondary">{user.district}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="font-mono font-bold text-primary text-lg">{user.points}</p>
                       <p className="font-tamil text-[10px] text-textSecondary flex items-center justify-end gap-1">
                         <FiZap className="text-secondary" /> {user.streak} நாள்
                       </p>
                    </div>
                 </GlassCard>
               ))}
             </motion.div>
           )}

           {activeTab === 'badges' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {badges.map((badge, i) => (
                  <GlassCard key={i} className={`p-6 text-center flex flex-col items-center justify-center ${badge.locked ? 'opacity-50 grayscale border-dashed border-glass' : 'border-secondary/30 bg-secondary/5 shadow-[0_0_15px_rgba(255,215,0,0.1)]'}`}>
                     <div className={`text-5xl mb-3 drop-shadow-lg ${badge.color}`}>
                       {badge.icon}
                     </div>
                     <h3 className="font-tamil font-bold text-white text-sm mb-1">{badge.title}</h3>
                     <p className="font-tamil text-[10px] text-textSecondary">{badge.desc}</p>
                     
                     {badge.locked && (
                       <div className="mt-3 bg-darkBg text-textSecondary px-2 py-1 rounded text-[10px] border border-glass flex items-center gap-1">
                         🔒 பூட்டப்பட்டுள்ளது
                       </div>
                     )}
                  </GlassCard>
                ))}
             </motion.div>
           )}
         </div>

         <div className="lg:col-span-1 space-y-6">
            {/* Daily Streak Card */}
            <GlassCard className="p-6 border-secondary/30">
               <h3 className="font-tamil font-bold text-white mb-4 flex items-center gap-2">
                 <FiActivity className="text-secondary" /> தினசரி தொடர்ச்சி
               </h3>
               <div className="flex items-center justify-between mb-4">
                 {[...Array(7)].map((_, i) => (
                   <div key={i} className="flex flex-col items-center gap-2">
                     <span className="text-[10px] text-textSecondary font-tamil">நாள் {i+1}</span>
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${i < 2 ? 'bg-secondary/20 border-secondary text-secondary shadow-[0_0_10px_rgba(255,215,0,0.3)]' : 'bg-darkBg border-glass text-glass'}`}>
                       {i < 2 ? '🔥' : ''}
                     </div>
                   </div>
                 ))}
               </div>
               <p className="text-xs text-textSecondary font-tamil text-center leading-relaxed">
                 இன்னும் 5 நாட்கள் தொடர்ந்து படிப்பதைத் தொடர்ந்தால் "7 நாள் போர்வீரன்" பதக்கம் கிடைக்கும்!
               </p>
            </GlassCard>

            {/* How to earn points info */}
            <GlassCard className="p-6">
               <h3 className="font-tamil font-bold text-white mb-4 flex items-center gap-2">
                 <FiTrendingUp className="text-success" /> புள்ளிகள் பெறுவது எப்படி?
               </h3>
               <ul className="space-y-3 font-tamil text-sm text-textSecondary">
                 <li className="flex justify-between items-center border-b border-glass pb-2">
                   <span>தினசரி உள்நுழைவு</span>
                   <span className="text-primary font-bold font-mono">+10 pt</span>
                 </li>
                 <li className="flex justify-between items-center border-b border-glass pb-2">
                   <span>ஒரு தலைப்பை முடிப்பது</span>
                   <span className="text-primary font-bold font-mono">+20 pt</span>
                 </li>
                 <li className="flex justify-between items-center border-b border-glass pb-2">
                   <span>தேர்வில் 80%+ மதிப்பெண்</span>
                   <span className="text-primary font-bold font-mono">+50 pt</span>
                 </li>
                 <li className="flex justify-between items-center">
                   <span>1v1 போட்டியில் வெற்றி</span>
                   <span className="text-primary font-bold font-mono">+100 pt</span>
                 </li>
               </ul>
            </GlassCard>
         </div>
      </div>

    </div>
  );
}

export default GamificationDash;
