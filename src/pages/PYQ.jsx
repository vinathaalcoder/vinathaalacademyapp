import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiFolder, FiBookmark, FiEye } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

const mockPyq = [
  { id: 101, year: 2022, subject: 'தமிழ்', topic: 'இலக்கியம்', q: "சிலப்பதிகாரம் என்ற நூலின் ஆசிரியர் யார்?", a: "இளங்கோவடிகள்", exp: "சிலப்பதிகாரம் ஐம்பெருங்காப்பியங்களில் ஒன்றாகும். இது சோழ நாட்டைச் சேர்ந்த இளங்கோவடிகளால் இயற்றப்பட்டது.", repeated: 3 },
  { id: 102, year: 2019, subject: 'GK', topic: 'அரசியல்', q: "இந்திய அரசியலமைப்பின் 32-வது விதி எதனை குறிப்பிடுகிறது?", a: "அரசியலமைப்புக்கு உட்பட்டு தீர்வு காணும் உரிமை", exp: "டாக்டர் பி.ஆர். அம்பேத்கர் இதை இந்திய அரசியலமைப்பின் 'இதயம் மற்றும் ஆன்மா' என்று அழைத்தார்.", repeated: 5 },
  { id: 103, year: 2021, subject: 'கணிதம்', topic: 'தனி வட்டி', q: "ஒரு தொகையானது 10 ஆண்டுகளில் இருமடங்காகிறது எனில் வட்டி விகிதம் என்ன?", a: "10%", exp: "வட்டி விகிதம் = (மடங்கு - 1) * 100 / ஆண்டுகள். (2-1)*100/10 = 10%", repeated: 2 },
];

function PYQ() {
  const [filterMode, setFilterMode] = useState('year'); // 'year' or 'topic'
  const [selectedYear, setSelectedYear] = useState('2022');
  const [revealedQuestions, setRevealedQuestions] = useState({});

  const years = ['2023', '2022', '2021', '2020', '2019', '2018'];
  
  const toggleReveal = (id) => {
    setRevealedQuestions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 md:pb-8 pt-6">
      <div className="text-center mb-8">
        <h1 className="font-tamil text-3xl font-bold text-white mb-2">கடந்த ஆண்டு வினாக்கள்</h1>
        <p className="text-textSecondary font-tamil">பழைய டிஎன்பிஎஸ்சி வினாத்தாள்களின் தொகுப்பு</p>
      </div>

      {/* Main Filter Toggle */}
      <div className="flex bg-darkBg/80 border border-glass rounded-xl p-1 w-full max-w-md mx-auto mb-8 shadow-inner">
         <button 
           onClick={() => setFilterMode('year')}
           className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-tamil font-bold text-sm transition-all ${filterMode==='year' ? 'bg-primary text-white shadow-[0_0_10px_rgba(255,107,0,0.4)]' : 'text-textSecondary hover:text-white'}`}
         >
           <FiCalendar /> ஆண்டு வாரியாக
         </button>
         <button 
           onClick={() => setFilterMode('topic')}
           className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-tamil font-bold text-sm transition-all ${filterMode==='topic' ? 'bg-primary text-white shadow-[0_0_10px_rgba(255,107,0,0.4)]' : 'text-textSecondary hover:text-white'}`}
         >
           <FiFolder /> தலைப்பு வாரியாக
         </button>
      </div>

      {/* Sub Filter Ribbon */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-8 pb-2">
         {filterMode === 'year' && years.map(y => (
            <button 
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-6 py-2 rounded-full font-bold border transition-colors shrink-0 ${selectedYear===y ? 'border-primary text-primary bg-primary/10' : 'border-glass text-textSecondary hover:border-white/20'}`}
            >
              {y}
            </button>
         ))}
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {mockPyq.map((item, i) => {
          const isRevealed = revealedQuestions[item.id];
          return (
             <motion.div 
               key={item.id}
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
             >
               <GlassCard className="p-5 md:p-6 border-l-[3px] border-l-secondary relative">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                     <span className="bg-darkBg text-xs font-bold font-mono px-2 py-1 rounded text-white border border-glass">{item.year}</span>
                     <span className="bg-glass text-xs font-bold font-tamil px-2 py-1 rounded text-secondary border border-glass">{item.subject} • {item.topic}</span>
                     
                     {item.repeated > 2 && (
                       <span className="bg-error/20 text-error text-[10px] font-bold font-tamil px-2 py-1 rounded ml-auto flex items-center gap-1">
                         🔥 {item.repeated} முறை வந்தது!
                       </span>
                     )}
                  </div>

                  <h3 className="font-tamil text-lg md:text-xl font-bold text-white mb-4 leading-relaxed pr-8">
                    {item.q}
                  </h3>

                  <button className="absolute top-6 right-6 text-textSecondary hover:text-primary transition-colors">
                     <FiBookmark className="text-xl" />
                  </button>

                  <AnimatePresence mode="wait">
                    {!isRevealed ? (
                      <motion.button 
                        key="btn"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => toggleReveal(item.id)}
                        className="font-tamil text-sm text-primary flex items-center gap-2 hover:underline font-bold bg-primary/10 px-4 py-2 rounded-lg transition-colors border border-primary/20"
                      >
                        <FiEye /> விடையை காட்டு
                      </motion.button>
                    ) : (
                      <motion.div 
                        key="ans"
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="bg-darkBg/50 border border-glass rounded-xl p-4 overflow-hidden"
                      >
                        <p className="font-tamil font-bold text-success text-lg mb-2">✅ விடை: {item.a}</p>
                        <p className="font-tamil text-textSecondary text-sm mb-0 ml-1 border-l-2 border-glass pl-3 py-1">
                           {item.exp}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </GlassCard>
             </motion.div>
          )
        })}
      </div>
    </div>
  );
}

export default PYQ;
