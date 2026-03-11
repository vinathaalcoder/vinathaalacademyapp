import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiRotateCcw, FiCheckCircle, FiXCircle, FiMinusCircle } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

function TestResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  // Fake state if accessed directly
  const testData = state?.testData || [];
  const answers = state?.answers || [];
  const timeTaken = state?.timeTaken || 0; // in seconds

  if (!testData.length) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center p-8">
          <p className="font-tamil text-xl text-textSecondary mb-4">முடிவுகள் கிடைக்கவில்லை.</p>
          <button onClick={() => navigate('/test')} className="btn-primary">தேர்வுக்கு திரும்பு</button>
        </div>
      </div>
    );
  }

  // Calculate Metrics
  const total = testData.length;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  answers.forEach((ans, idx) => {
    if (ans === null) skipped++;
    else if (ans === testData[idx].ans) correct++;
    else wrong++;
  });

  const percentage = Math.round((correct / total) * 100);
  
  // Format MM:SS
  const formatTime = (secs) => `${Math.floor(secs / 60)}m ${secs % 60}s`;

  // Animation variants
  const circleVariants = {
    hidden: { strokeDashoffset: 565 },
    visible: { 
      strokeDashoffset: 565 - (565 * percentage) / 100,
      transition: { duration: 2, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto pb-24 md:pb-8 pt-6">
      <h1 className="font-tamil text-3xl font-bold text-white text-center mb-8">தேர்வு முடிவுகள்</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Main Score Ring */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-1"
        >
          <GlassCard className="p-8 flex flex-col items-center justify-center h-full text-center relative overflow-hidden">
            {/* Confetti / Glow backdrop based on score */}
            {percentage >= 80 && (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.1)_0%,transparent_70%)] animate-pulse"></div>
            )}
            
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="90" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-darkBg border-glass" />
                <motion.circle 
                  variants={circleVariants}
                  initial="hidden"
                  animate="visible"
                  cx="96" cy="96" r="90" 
                  stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="565"
                  className={`${percentage >= 80 ? 'text-success' : percentage >= 50 ? 'text-primary' : 'text-error'} drop-shadow-[0_0_10px_currentColor]`} 
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-bold text-5xl text-white font-mono">{percentage}%</span>
                <span className="text-xs text-textSecondary font-tamil mt-1">மதிப்பெண்</span>
              </div>
            </div>

            <h2 className="font-tamil text-2xl font-bold text-white mb-2">
              {percentage >= 80 ? 'சிறப்பான செயல்பாடு! 🌟' : percentage >= 50 ? 'நல்ல முயற்சி! 👍' : 'மேலும் பயிற்சி தேவை! 📚'}
            </h2>
            <p className="text-textSecondary text-sm font-tamil text-center">
              நீங்கள் {total} கேள்விகளுக்கு {correct} சரியான விடைகளை அளித்துள்ளீர்கள்.
            </p>
          </GlassCard>
        </motion.div>

        {/* Stats Summary */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-2 gap-4"
        >
          <GlassCard className="p-6 flex flex-col justify-center border-l-4 border-success">
             <div className="flex items-center gap-3 mb-2">
               <FiCheckCircle className="text-success text-2xl" />
               <h3 className="font-tamil text-lg font-bold text-textSecondary">சரியானவை</h3>
             </div>
             <p className="text-4xl font-bold text-white font-mono">{correct}</p>
          </GlassCard>

          <GlassCard className="p-6 flex flex-col justify-center border-l-4 border-error">
             <div className="flex items-center gap-3 mb-2">
               <FiXCircle className="text-error text-2xl" />
               <h3 className="font-tamil text-lg font-bold text-textSecondary">தவறானவை</h3>
             </div>
             <p className="text-4xl font-bold text-white font-mono">{wrong}</p>
          </GlassCard>

          <GlassCard className="p-6 flex flex-col justify-center border-l-4 border-glass">
             <div className="flex items-center gap-3 mb-2">
               <FiMinusCircle className="text-textSecondary text-2xl" />
               <h3 className="font-tamil text-lg font-bold text-textSecondary">தவிர்த்தவை</h3>
             </div>
             <p className="text-4xl font-bold text-white font-mono">{skipped}</p>
          </GlassCard>

          <GlassCard className="p-6 flex flex-col justify-center border-l-4 border-primary">
             <div className="flex items-center gap-3 mb-2">
               <FiRotateCcw className="text-primary text-2xl" />
               <h3 className="font-tamil text-lg font-bold text-textSecondary">எடுத்துக்கொண்ட நேரம்</h3>
             </div>
             <p className="text-3xl font-bold text-white font-mono">{formatTime(timeTaken)} / 5m</p>
          </GlassCard>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10 border-b border-glass pb-10">
        <button onClick={() => navigate('/test')} className="flex-1 btn-primary flex items-center justify-center gap-2">
          <FiRotateCcw /> மீண்டும் எழுதுக
        </button>
        <button onClick={() => navigate('/')} className="flex-1 bg-glass border border-glass text-white font-bold py-3 px-6 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2">
          <FiHome /> முகப்புச் செல்
        </button>
      </div>

      {/* Answer Key Review */}
      <h3 className="font-tamil text-2xl font-bold text-white mb-6 flex items-center gap-3 border-l-4 border-primary pl-4">
        விடை சரிபார்ப்பு
      </h3>

      <div className="space-y-6">
        {testData.map((q, idx) => {
          const userAns = answers[idx];
          const isCorrectAns = userAns === q.ans;
          const isSkippedOpt = userAns === null;

          return (
            <motion.div 
               key={q.id}
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className={`glass-card p-6 border-l-4 ${isCorrectAns ? 'border-success' : isSkippedOpt ? 'border-glass' : 'border-error'}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h4 className="font-tamil text-lg text-white font-bold leading-relaxed">{idx + 1}. {q.q}</h4>
                <div className="shrink-0 mt-1">
                  {isCorrectAns 
                    ? <span className="text-success flex items-center gap-1 text-sm font-bold bg-success/10 px-2 py-1 rounded"><FiCheckCircle/> சரி</span>
                    : isSkippedOpt
                    ? <span className="text-textSecondary flex items-center gap-1 text-sm font-bold bg-glass px-2 py-1 rounded"><FiMinusCircle/> இல்லை</span>
                    : <span className="text-error flex items-center gap-1 text-sm font-bold bg-error/10 px-2 py-1 rounded"><FiXCircle/> தவறு</span>
                  }
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {q.options.map((opt, oIdx) => {
                  let badgeStatus = 'bg-glass/50 border-transparent text-textSecondary';
                  
                  if (oIdx === q.ans) {
                    badgeStatus = 'bg-success/20 border-success text-success font-bold shadow-[0_0_10px_rgba(0,255,136,0.1)] border-2'; // Actual Correct Answer
                  } else if (oIdx === userAns && !isCorrectAns) {
                    badgeStatus = 'bg-error/20 border-error text-error font-bold border-2 opacity-50'; // User's Wrong Choice
                  }

                  return (
                    <div key={oIdx} className={`p-3 rounded-lg border flex items-center gap-3 font-tamil text-sm ${badgeStatus}`}>
                       <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-xs bg-darkBg/50 shrink-0">
                         {String.fromCharCode(65 + oIdx)}
                       </div>
                       {opt}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}

export default TestResult;
