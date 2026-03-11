import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEdit3, FiRefreshCw, FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

const mockFlashcards = [
  { id: 1, front: "பாண்டியர்களின் தலைநகரம் எது?", back: "மதுரை உறைந்தை" },
  { id: 2, front: "இந்திய அரசியலமைப்பின் முகப்புரை எந்த நாட்டை பின்பற்றி உருவாக்கப்பட்டது?", back: "அமெரிக்கா" },
  { id: 3, front: "நீதித் துறை சீர்திருத்தங்கள் தொடர்பான கமிட்டி?", back: "மலிமத் கமிட்டி (Malimath Committee)" }
];

function Revision() {
  const [activeTab, setActiveTab] = useState('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [notes, setNotes] = useState("");

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev + 1) % mockFlashcards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev === 0 ? mockFlashcards.length - 1 : prev - 1));
    }, 150);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto pb-24 md:pb-8 pt-6">
      <h1 className="font-tamil text-3xl font-bold text-white mb-2 text-center">திருப்புதல் (Revision)</h1>
      <p className="text-textSecondary font-tamil text-center mb-8">நினைவாற்றலை மேம்படுத்தும் கருவிகள்</p>

      <div className="flex bg-darkBg/80 border border-glass rounded-xl p-1 w-full max-w-sm mx-auto mb-10 shadow-inner">
         <button 
           onClick={() => setActiveTab('flashcards')}
           className={`flex-1 py-2 rounded-lg font-tamil font-bold text-sm transition-all ${activeTab==='flashcards' ? 'bg-primary text-white shadow-[0_0_10px_rgba(255,107,0,0.4)]' : 'text-textSecondary hover:text-white'}`}
         >
           Flashcards
         </button>
         <button 
           onClick={() => setActiveTab('notes')}
           className={`flex-1 py-2 rounded-lg font-tamil font-bold text-sm transition-all ${activeTab==='notes' ? 'bg-secondary text-darkBg shadow-[0_0_10px_rgba(255,215,0,0.4)]' : 'text-textSecondary hover:text-white'}`}
         >
           என் குறிப்புகள்
         </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'flashcards' ? (
          <motion.div 
            key="flashcards"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center"
          >
             <div className="w-full max-w-lg perspective-1000 mb-8 h-64 relative">
                <motion.div
                   className="w-full h-full relative preserve-3d cursor-pointer"
                   animate={{ rotateY: isFlipped ? 180 : 0 }}
                   transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                   onClick={() => setIsFlipped(!isFlipped)}
                >
                   {/* Front */}
                   <GlassCard className="absolute inset-0 backface-hidden p-8 flex flex-col justify-center items-center text-center border-l-4 border-l-primary bg-gradient-to-br from-darkBg to-primary/5">
                      <p className="text-textSecondary text-xs absolute top-4 right-4">கேள்வி அட்டை {cardIndex + 1}/{mockFlashcards.length}</p>
                      <h3 className="font-tamil text-xl md:text-2xl font-bold text-white leading-relaxed">{mockFlashcards[cardIndex].front}</h3>
                      <p className="text-textSecondary text-xs absolute bottom-4 border px-3 py-1 rounded-full border-glass flex items-center gap-2">
                        <FiRefreshCw /> திருப்ப அழுத்தவும்
                      </p>
                   </GlassCard>

                   {/* Back */}
                   <GlassCard className="absolute inset-0 backface-hidden p-8 flex flex-col justify-center items-center text-center border-l-4 border-l-success bg-gradient-to-br from-darkBg to-success/10 rotate-y-180">
                      <p className="text-textSecondary text-xs absolute top-4 left-4">பதில்</p>
                      <h3 className="font-tamil text-2xl md:text-3xl font-bold text-success leading-relaxed">{mockFlashcards[cardIndex].back}</h3>
                   </GlassCard>
                </motion.div>
             </div>

             <div className="flex justify-center gap-6 w-full max-w-lg">
                <button onClick={handlePrev} className="flex-1 bg-glass border border-glass text-white font-tamil font-bold py-3 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                   <FiChevronLeft /> முந்தைய
                </button>
                <button onClick={handleNext} className="flex-1 bg-primary text-white font-tamil font-bold py-3 rounded-xl hover:bg-[#ff8533] shadow-[0_0_15px_rgba(255,107,0,0.3)] transition-all flex items-center justify-center gap-2">
                   அடுத்த <FiChevronRight />
                </button>
             </div>
          </motion.div>
        ) : (
          <motion.div 
            key="notes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
             <GlassCard className="p-6">
                <h3 className="font-tamil text-xl font-bold text-white mb-4 flex items-center gap-2"><FiEdit3 className="text-secondary" /> விரைவுக் குறிப்புகள் எழுதுக</h3>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="டிஎன்பிஎஸ்சி தேர்வுக்கு தேவையான முக்கிய ஷார்ட்கட்ஸ் மற்றும் உங்களுக்கான தனிப்பட்ட குறிப்புகளை இங்கு சேமிக்கவும்..."
                  className="w-full h-64 bg-darkBg/50 border border-glass rounded-xl p-4 text-white font-tamil focus:border-secondary outline-none resize-none leading-relaxed"
                ></textarea>
                <div className="flex justify-end mt-4">
                  <button className="bg-secondary text-darkBg font-tamil font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                     சேமி
                  </button>
                </div>
             </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Revision;
