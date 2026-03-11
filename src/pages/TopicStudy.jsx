import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiBookmark, FiChevronDown, FiCheckCircle } from 'react-icons/fi';

// Dummy Data
const dummyQuestions = [
  {
    id: 1,
    question: "சிந்து சமவெளி நாகரிகத்தில் கண்டுபிடிக்கப்பட்ட மிகப்பெரிய நகரம் எது?",
    answer: "மொகஞ்சதாரோ",
    explanation: "மொகஞ்சதாரோ சிந்து சமவெளி நாகரிகத்தின் மிகப்பெரிய மற்றும் மிகவும் நன்கு திட்டமிடப்பட்ட நகரங்களில் ஒன்றாகும். இங்கு பெரிய குளம் மற்றும் தானியக் களஞ்சியம் கண்டுபிடிக்கப்பட்டது.",
  },
  {
    id: 2,
    question: "சங்க காலத்தில் பாண்டியர்களின் துறைமுகம் எது?",
    answer: "கொற்கை",
    explanation: "கொற்கை என்பது ஆரம்பகால பாண்டியர்களின் முக்கிய துறைமுகமாக விளங்கியது. இது முத்து குளித்தலுக்கு மிகவும் புகழ்பெற்றதாகும்.",
  },
  {
    id: 3,
    question: "இந்திய அரசியலமைப்பின் வரைவுக்குழு தலைவர் யார்?",
    answer: "டாக்டர் பி.ஆர். அம்பேத்கர்",
    explanation: "இந்திய அரசியலமைப்பை உருவாக்க அமைக்கப்பட்ட வரைவுக்குழுவின் தலைவராக டாக்டர் பி.ஆர். அம்பேத்கர் செயல்பட்டார். எனவே இவர் இந்திய அரசியலமைப்பின் தந்தை என அழைக்கப்படுகிறார்.",
  }
];

function QACard({ data, onMarkRead }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRead, setIsRead] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleReadToggle = () => {
    const newVal = !isRead;
    setIsRead(newVal);
    if(newVal && onMarkRead) onMarkRead();
  };

  return (
    <motion.div 
      layout
      transition={{ duration: 0.3 }}
      className={`glass-card p-5 border-l-4 ${isRead ? 'border-l-success border-t-success/20 border-r-success/20 border-b-success/20 shadow-[0_0_15px_rgba(0,255,136,0.1)]' : 'border-l-primary'} relative`}
    >
      <div className="flex gap-4 justify-between items-start mb-4">
        <h3 className="font-tamil text-lg md:text-xl font-bold text-white leading-relaxed flex-1">
          {data.question}
        </h3>
        <button 
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`p-2 rounded-full transition-colors ${isBookmarked ? 'text-primary bg-primary/20' : 'text-textSecondary hover:bg-glass hover:text-white'}`}
        >
          <FiBookmark className={isBookmarked ? "fill-current" : ""} />
        </button>
      </div>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-full bg-glass text-textSecondary hover:text-white hover:bg-white/5 border border-glass rounded-xl py-3 font-tamil flex items-center justify-center gap-2 transition-all mt-2"
          >
            👁 விடை காண்க <FiChevronDown />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mt-4"
          >
            <div className="bg-success/10 border border-success/30 rounded-xl p-4 mb-4">
              <p className="font-tamil font-bold text-success text-lg flex items-center gap-2">
                ✅ விடை: <span className="text-white">{data.answer}</span>
              </p>
            </div>
            
            <div className="bg-darkBg/50 border border-glass rounded-xl p-4 mb-6">
              <p className="font-tamil font-bold text-secondary mb-2 flex items-center gap-2">
                📖 விளக்கம்:
              </p>
              <p className="font-tamil text-textSecondary text-sm md:text-base leading-relaxed">
                {data.explanation}
              </p>
            </div>

            <button 
              onClick={handleReadToggle}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-tamil font-bold text-sm transition-all
                ${isRead ? 'bg-success/20 text-success border border-success/50' : 'bg-glass text-textSecondary hover:text-white border border-glass'}`}
            >
              <FiCheckCircle className={isRead ? "text-success" : ""} />
              {isRead ? 'படித்தாச்சு' : 'படித்ததாக குறியிடு'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TopicStudy() {
  const { subject, topicId } = useParams();
  const navigate = useNavigate();
  const [readCount, setReadCount] = useState(0);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalQuestions = dummyQuestions.length;
  const progressPercent = (readCount / totalQuestions) * 100;

  return (
    <div className="min-h-screen relative pb-32">
      {/* Header (Sticky) */}
      <div className="sticky top-0 z-30 bg-darkBg/80 backdrop-blur-xl border-b border-glass px-4 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => navigate('/study')}
            className="flex items-center gap-2 text-textSecondary hover:text-white font-tamil text-sm mb-3 transition-colors"
          >
            <FiArrowLeft /> திரும்பு
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-primary font-bold mb-1 uppercase tracking-wider">{subject} &gt; {topicId}</p>
              <h1 className="font-tamil text-2xl md:text-3xl font-bold text-white">சிந்து சமவெளி நாகரிகம்</h1>
            </div>
            
            <div className="w-full md:w-64">
              <div className="flex justify-between text-xs font-tamil mb-1">
                <span className="text-textSecondary">படித்தவை: {readCount}/{totalQuestions}</span>
                <span className="text-success font-bold">{Math.round(progressPercent)}%</span>
              </div>
              <div className="h-2 w-full bg-darkBg border border-glass rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-success to-[#88ffcc] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        {dummyQuestions.map((q) => (
          <QACard 
            key={q.id} 
            data={q} 
            onMarkRead={() => setReadCount(prev => Math.min(prev + 1, totalQuestions))} 
          />
        ))}
        
        {readCount === totalQuestions && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary/10 border border-primary/40 rounded-2xl p-8 text-center mt-10"
          >
             <div className="text-5xl mb-4">🏆</div>
             <h3 className="font-tamil text-2xl font-bold text-primary mb-2">வாழ்த்துகள்!</h3>
             <p className="text-textSecondary font-tamil mb-6">இந்த தலைப்பை நீங்கள் முழுமையாக படித்துவிட்டீர்கள்.</p>
             <button 
               onClick={() => navigate('/test/play')}
               className="btn-primary"
             >
               இந்த தலைப்பில் தேர்வு எழுது
             </button>
          </motion.div>
        )}
      </div>

      {/* Bottom Floating Nav for reading */}
      <div className="fixed bottom-[80px] md:bottom-8 left-0 w-full z-20 px-4 pointer-events-none">
        <div className="max-w-4xl mx-auto flex justify-center pointer-events-auto">
           <button 
              onClick={() => navigate('/test')}
              className="bg-darkBg/90 backdrop-blur-md border border-primary text-primary hover:bg-primary hover:text-white font-tamil font-bold px-6 py-3 rounded-full shadow-[0_0_20px_rgba(255,107,0,0.3)] transition-all flex items-center gap-2"
           >
              <span>தேர்வு எழுதிப் பார்</span>
              <FiCheckCircle />
           </button>
        </div>
      </div>
    </div>
  );
}

export default TopicStudy;
