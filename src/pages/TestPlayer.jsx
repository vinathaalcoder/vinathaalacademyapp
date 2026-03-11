import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiChevronLeft, FiChevronRight, FiList, FiCheckCircle } from 'react-icons/fi';

// Dummy Test Questions
const testData = [
  { id: 1, q: "திருக்குறளில் உள்ள மொத்த விதிகளின் (அதிகாரங்கள்) எண்ணிக்கை எத்தனை?", options: ["108", "133", "120", "144"], ans: 1 },
  { id: 2, q: "2024 ஆம் ஆண்டிற்கான ஒலிம்பிக் போட்டிகள் எங்கு நடைபெற உள்ளது?", options: ["டோக்கியோ", "லண்டன்", "பாரிஸ்", "லாஸ் ஏஞ்சல்ஸ்"], ans: 2 },
  { id: 3, q: "A என்பவர் ஒரு வேலையை 10 நாட்களிலும் B அதே வேலையை 15 நாட்களிலும் செய்து முடிப்பர் எனில் இருவரும் இணைந்து அவ்வேலையை முடிக்க எத்தனை நாட்கள் ஆகும்?", options: ["6", "5", "8", "12"], ans: 0 },
  { id: 4, q: "இந்திய ரிசர்வ் வங்கி எப்போது நாட்டுடைமையாக்கப்பட்டது?", options: ["1947", "1949", "1950", "1952"], ans: 1 },
  { id: 5, q: "குடியரசுத் தலைவரின் பதவிக்காலம் என்ன?", options: ["4 ஆண்டுகள்", "5 ஆண்டுகள்", "6 ஆண்டுகள்", "5 அல்லது 6 ஆண்டுகள்"], ans: 1 }
];

function CircularTimer({ timeLeft, totalTime }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (timeLeft / totalTime) * circumference;
  
  // Color change near end
  const isUrgent = timeLeft < 60; // less than 1 min

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-3 bg-darkBg/50 border border-glass px-4 py-2 rounded-xl">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="24" cy="24" r={radius} stroke="currentColor" strokeWidth="4" fill="transparent" className="text-glass" />
          <circle 
            cx="24" cy="24" r={radius} 
            stroke="currentColor" strokeWidth="4" fill="transparent" 
            strokeDasharray={circumference} 
            strokeDashoffset={strokeDashoffset} 
            className={`transition-all duration-1000 linear ${isUrgent ? 'text-error' : 'text-primary'}`} 
          />
        </svg>
        <FiClock className={`absolute text-lg ${isUrgent ? 'text-error animate-pulse' : 'text-primary'}`} />
      </div>
      <div>
        <div className="text-[10px] text-textSecondary uppercase tracking-wider font-bold">மீதமுள்ள நேரம்</div>
        <div className={`font-mono font-bold text-lg ${isUrgent ? 'text-error' : 'text-white'}`}>
          {formatTime(timeLeft)}
        </div>
      </div>
    </div>
  );
}

function TestPlayer() {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(new Array(testData.length).fill(null));
  const [showPalette, setShowPalette] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 mins mock

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOptionSelect = (optIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = optIndex;
    setAnswers(newAnswers);
  };

  const currentQ = testData[currentIdx];
  const answeredCount = answers.filter(a => a !== null).length;

  const handleSubmit = () => {
    // In real app, we'd save it to Context/Firestore and pass ID
    navigate('/test/result', { state: { testData, answers, timeTaken: 300 - timeLeft } });
  };

  return (
    <div className="h-screen flex flex-col bg-darkBg relative overflow-hidden">
      {/* Background Mesh (subtle) */}
      <div className="fixed inset-0 bg-mesh opacity-30 pointer-events-none"></div>

      {/* Header */}
      <div className="flex-none bg-darkBg/90 backdrop-blur-xl border-b border-glass p-4 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-tamil font-bold text-white text-lg hidden md:block">முழு போலி தேர்வு (Mock)</h1>
            <p className="font-tamil text-textSecondary text-xs">கேள்வி {currentIdx + 1} / {testData.length}</p>
          </div>
          
          <CircularTimer timeLeft={timeLeft} totalTime={300} />
          
          <button 
            onClick={() => setShowPalette(!showPalette)}
            className="md:hidden bg-glass p-2 rounded-xl text-textSecondary hover:text-white border border-glass"
          >
            <FiList className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="flex-1 flex max-w-5xl mx-auto w-full relative z-10 overflow-hidden">
        
        {/* Question Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col w-full">
          <motion.div 
            key={currentIdx}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            <h2 className="font-tamil text-xl md:text-2xl font-bold text-white leading-relaxed mb-8">
              <span className="text-textSecondary mr-2">{currentQ.id}.</span> 
              {currentQ.q}
            </h2>

            <div className="space-y-4">
              {currentQ.options.map((opt, i) => {
                const isSelected = answers[currentIdx] === i;
                return (
                  <button
                    key={i}
                    onClick={() => handleOptionSelect(i)}
                    className={`w-full text-left p-4 rounded-xl font-tamil text-lg border-2 transition-all flex items-center gap-4 ${
                      isSelected 
                        ? 'bg-primary/20 border-primary text-white shadow-[0_0_15px_rgba(255,107,0,0.2)]' 
                        : 'bg-glass border-transparent text-textSecondary hover:bg-glass/80 hover:text-white hover:border-glass'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex justify-center items-center text-sm font-bold border-2 transition-colors ${
                      isSelected ? 'border-primary bg-primary text-white' : 'border-textSecondary/50 bg-darkBg'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    {opt}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Action Bar */}
          <div className="mt-8 pt-6 border-t border-glass flex items-center justify-between">
            <button 
              onClick={() => setCurrentIdx(p => Math.max(0, p - 1))}
              disabled={currentIdx === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-glass text-white font-tamil font-bold disabled:opacity-30 transition-all border border-glass hover:bg-white/10"
            >
              <FiChevronLeft /> முந்தைய
            </button>
            <button 
              onClick={() => setCurrentIdx(p => Math.min(testData.length - 1, p + 1))}
              disabled={currentIdx === testData.length - 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-tamil font-bold disabled:opacity-30 transition-all shadow-lg hover:bg-[#ff8533] hover:shadow-[0_0_15px_rgba(255,107,0,0.5)]"
            >
              அடுத்த <FiChevronRight />
            </button>
          </div>
        </div>

        {/* Desktop Palette Sidebar (or Mobile Overlay) */}
        <div className={`${showPalette ? 'fixed inset-0 z-40 bg-darkBg/95 backdrop-blur-xl p-6 md:p-0 md:bg-transparent md:backdrop-blur-none' : 'hidden'} md:block md:static md:w-80 md:border-l border-glass md:p-6 flex flex-col`}>
          
          <div className="flex justify-between items-center mb-6 md:hidden">
            <h3 className="font-tamil font-bold text-white">கேள்வி தட்டு</h3>
            <button onClick={() => setShowPalette(false)} className="text-textSecondary p-2">✕</button>
          </div>

          <div className="flex items-center justify-between mb-6 bg-glass p-4 rounded-xl border border-glass">
             <div className="text-center">
               <div className="text-2xl font-bold text-success">{answeredCount}</div>
               <div className="text-[10px] text-textSecondary font-tamil">பதிலளித்தவை</div>
             </div>
             <div className="w-px h-10 bg-glass text-transparent">|</div>
             <div className="text-center">
               <div className="text-2xl font-bold text-textSecondary">{testData.length - answeredCount}</div>
               <div className="text-[10px] text-textSecondary font-tamil">பதிலளிக்காதவை</div>
             </div>
          </div>

          <div className="grid grid-cols-5 md:grid-cols-4 gap-3 overflow-y-auto pb-6">
            {testData.map((q, i) => {
              const isAns = answers[i] !== null;
              const isCurr = currentIdx === i;
              return (
                <button
                  key={q.id}
                  onClick={() => { setCurrentIdx(i); setShowPalette(false); }}
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                    isCurr ? 'ring-2 ring-offset-2 ring-offset-darkBg ring-white' : ''
                  } ${
                    isAns ? 'bg-success/20 border-success text-success' : 'bg-glass border-glass text-textSecondary hover:text-white'
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          <button 
            onClick={handleSubmit}
            className="mt-auto w-full btn-primary flex items-center justify-center gap-2 mb-[100px] md:mb-0" // mb offset for mobile bottom nav
          >
            <FiCheckCircle /> தேர்வை முடி
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestPlayer;
