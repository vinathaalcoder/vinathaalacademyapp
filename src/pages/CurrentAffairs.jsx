import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiGlobe, FiAward, FiTarget, FiBookmark } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

// Dummy API response
const mockArticles = [
  {
    id: 1,
    category: "தமிழ்நாடு",
    icon: <FiTarget />,
    color: "from-orange-500 to-red-500",
    headline: "தமிழக பட்ஜெட் 2024 தாக்கல்: கல்விக்கு முக்கியத்துவம்",
    summary: "தமிழ்நாடு அரசு 2024-25 நிதியாண்டிற்கான பட்ஜெட்டை இன்று தாக்கல் செய்தது. பள்ளிக் கல்வித்துறைக்கு மிக அதிக நிதி ஒதுக்கீடு செய்யப்பட்டுள்ளது.",
    tnpsc_relevance: "தமிழ்நாடு பொருளாதாரம் & நலத்திட்டங்கள்",
    key_facts: [
      "பள்ளிக்கல்வித்துறைக்கு ரூ.44,042 கோடி ஒதுக்கீடு",
      "புதிய காலை உணவு திட்டம் விரிவாக்கம்",
      "1000 புதிய பேருந்துகள் கொள்முதல்"
    ]
  },
  {
    id: 2,
    category: "விளையாட்டு",
    icon: <FiAward />,
    color: "from-green-500 to-emerald-500",
    headline: "பாரீஸ் ஒலிம்பிக்கில் இந்தியா புதிய தடகள சாதனை",
    summary: "நடைபெற்று வரும் பாரீஸ் ஒலிம்பிக் போட்டிகளில் இந்திய வீரர் புதிய தேசிய சாதனையை படைத்துள்ளார்.",
    tnpsc_relevance: "நடப்பு நிகழ்வுகள் - விளையாட்டு",
    key_facts: [
      "ஈட்டி எறிதலில் வெள்ளி பதக்கம்",
      "இது இந்தியாவின் 5வது பதக்கம்",
      "தடகள வரலாற்றில் முக்கிய மைல்கல்"
    ]
  },
  {
    id: 3,
    category: "இந்தியா",
    icon: <FiGlobe />,
    color: "from-blue-500 to-cyan-500",
    headline: "புதிய இஸ்ரோ ராக்கெட் திட்டம் அறிவிப்பு",
    summary: "இந்திய விண்வெளி ஆராய்ச்சி மையம் (ISRO) ககன்யான் திட்டத்தின் அடுத்தக்கட்ட சோதனையை வெற்றிகரமாக முடித்துள்ளது.",
    tnpsc_relevance: "அறிவியல் தொழில்நுட்பம்",
    key_facts: [
      "ஆளில்லா விண்கலம் வெற்றிகரமாக ஏவப்பட்டது",
      "பூமிக்கு பாதுகாப்பாக திரும்பியது",
      "2025ல் மனிதர்களை அனுப்ப திட்டம்"
    ]
  }
];

function CurrentAffairs() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('இன்று');
  const [expandedId, setExpandedId] = useState(null);

  // Mock fetching Claude API equivalent
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const tabs = ['இன்று', 'நேற்று', 'கடந்த 7 நாட்கள்', 'மாதம்'];
  const categories = ['அனைத்தும்', 'தமிழ்நாடு', 'இந்தியா', 'சர்வதேசம்', 'விளையாட்டு', 'அறிவியல்'];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 md:pb-8 pt-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
           <div className="flex items-center gap-3 text-primary mb-2">
             <FiGlobe className="text-2xl animate-spin-slow" />
             <span className="font-tamil font-bold tracking-widest text-xs border border-primary/30 bg-primary/10 px-2 py-1 rounded">AI POWERED</span>
           </div>
           <h1 className="font-tamil text-3xl md:text-4xl font-bold text-white mb-2">தினசரி குறிப்புகள்</h1>
           <p className="text-textSecondary font-tamil">TNPSC குரூப் 4 தேர்வுக்கு தேவையான முக்கிய நடப்பு நிகழ்வுகள்</p>
        </div>
        
        <div className="flex items-center gap-2 bg-glass p-1 rounded-xl w-full md:w-auto overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`whitespace-nowrap px-4 py-2 font-tamil text-sm rounded-lg transition-all ${
                 activeTab === tab ? 'bg-primary text-white font-bold shadow-[0_0_15px_rgba(255,107,0,0.4)]' : 'text-textSecondary hover:text-white'
               }`}
             >
               {tab}
             </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
         {categories.map((c, i) => (
           <button key={c} className={`font-tamil text-xs px-3 py-1.5 rounded-full border transition-all ${i===0 ? 'bg-white/10 border-white/20 text-white' : 'border-glass text-textSecondary hover:border-white/20 hover:text-white'}`}>
             {c}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {loading ? (
             [1,2,3,4,5,6].map(i => (
               <motion.div key={`skel-${i}`} layout initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                 <GlassCard className="p-6 h-64 border-glass/50 !shadow-none">
                    <div className="flex gap-2 mb-4">
                      <div className="w-20 h-6 bg-glass/80 rounded animate-pulse"></div>
                    </div>
                    <div className="w-full h-8 bg-glass/80 rounded animate-pulse mb-3"></div>
                    <div className="w-3/4 h-8 bg-glass/80 rounded animate-pulse mb-6"></div>
                    <div className="space-y-2">
                       <div className="w-full h-3 bg-glass/50 rounded animate-pulse"></div>
                       <div className="w-5/6 h-3 bg-glass/50 rounded animate-pulse"></div>
                       <div className="w-4/6 h-3 bg-glass/50 rounded animate-pulse"></div>
                    </div>
                 </GlassCard>
               </motion.div>
             ))
          ) : (
             mockArticles.map((article, i) => (
               <motion.div 
                 key={article.id}
                 layout
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
               >
                 <GlassCard className="p-6 flex flex-col h-full border-t-2 border-t-white/10 group hover:border-t-primary transition-all">
                    <div className="flex justify-between items-start mb-4">
                       <div className={`flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r ${article.color} px-2.5 py-1 rounded shadow-md`}>
                         {article.icon} {article.category}
                       </div>
                       <button className="text-textSecondary hover:text-white p-1 transition-colors">
                         <FiBookmark />
                       </button>
                    </div>

                    <h2 className="font-tamil font-bold text-xl text-white mb-3 leading-snug group-hover:text-primary transition-colors">
                      {article.headline}
                    </h2>
                    <p className="font-tamil text-sm text-textSecondary mb-4 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>

                    <div className="mt-auto">
                       <div className="bg-darkBg border border-glass rounded-lg p-2.5 mb-3">
                          <p className="font-tamil text-xs text-secondary flex items-center gap-1.5">
                            <span className="text-lg">📌</span> TNPSC தொடர்பு: {article.tnpsc_relevance}
                          </p>
                       </div>

                       <button 
                         onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
                         className="font-tamil text-xs text-primary font-bold hover:underline py-1 w-full text-left flex justify-between items-center"
                       >
                         {expandedId === article.id ? 'சுருக்கிக் காண்க ▲' : 'முக்கிய தகவல்கள் ▼'}
                       </button>

                       <AnimatePresence>
                         {expandedId === article.id && (
                           <motion.ul 
                             initial={{ opacity: 0, height: 0 }}
                             animate={{ opacity: 1, height: 'auto' }}
                             exit={{ opacity: 0, height: 0 }}
                             className="overflow-hidden mt-2 space-y-2 pl-4 border-l border-primary/30"
                           >
                             {article.key_facts.map((fact, idx) => (
                               <li key={idx} className="font-tamil text-sm text-textSecondary list-disc marker:text-primary">
                                 {fact}
                               </li>
                             ))}
                           </motion.ul>
                         )}
                       </AnimatePresence>
                    </div>
                 </GlassCard>
               </motion.div>
             ))
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

export default CurrentAffairs;
