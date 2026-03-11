import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBook, FiTarget, FiAward, FiArrowRight } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

function Test() {
  const navigate = useNavigate();

  const testModes = [
    {
      id: 'book',
      title: 'பாடப்புத்தக வாரியாக',
      desc: '6 ஆம் வகுப்பு முதல் 12 ஆம் வகுப்பு வரை உள்ள பள்ளிப் புத்தகங்களிலிருந்து நேரடியாகத் தேர்ந்தெடுக்கப்பட்ட வினாக்கள்.',
      icon: <FiBook />,
      color: 'text-blue-400',
      bgGlow: 'from-blue-500/20 to-transparent',
      actionText: 'வகுப்பைத் தேர்ந்தெடு',
    },
    {
      id: 'topic',
      title: 'தலைப்பு வாரியாக',
      desc: 'TNPSC பாடத்திட்டத்தின் அடிப்படையில் தனித்தனி தலைப்புகளுக்கான பிரத்யேக தேர்வுகள்.',
      icon: <FiTarget />,
      color: 'text-green-400',
      bgGlow: 'from-green-500/20 to-transparent',
      actionText: 'தலைப்பைத் தேர்ந்தெடு',
    },
    {
      id: 'mock',
      title: 'முழு போலி தேர்வு',
      desc: '200 வினாக்கள் (100 தமிழ் + 75 GK + 25 கணிதம்). 3 மணி நேர கால அவகாசம். உண்மையான தேர்வு அனுபவம்!',
      icon: <FiAward />,
      color: 'text-primary',
      bgGlow: 'from-primary/20 to-transparent',
      actionText: 'இப்போதே தொடங்கு',
    }
  ];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 md:pb-8 h-full flex flex-col pt-10">
      
      <div className="text-center mb-10">
        <h1 className="font-tamil text-3xl md:text-4xl font-bold text-white mb-3">
          பயிற்சியே வெற்றி! <span className="text-primary">🎯</span>
        </h1>
        <p className="text-textSecondary font-tamil max-w-lg mx-auto">
          உங்கள் தயார்நிலையைச் சோதிக்கவும், நேர நிர்வாகத்தை மேம்படுத்தவும் தேர்வுகள் எழுதுங்கள்.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-center">
        {testModes.map((mode, i) => (
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, type: 'spring', stiffness: 200 }}
            className="h-full"
          >
             <GlassCard className="h-full p-8 flex flex-col relative overflow-hidden group">
                {/* Background Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${mode.bgGlow} rounded-bl-full opacity-50`}></div>
                
                <div className={`text-5xl ${mode.color} mb-6 drop-shadow-lg transform group-hover:scale-110 transition-transform origin-left`}>
                   {mode.icon}
                </div>
                
                <h2 className="font-tamil text-2xl font-bold text-white mb-4">
                  {mode.title}
                </h2>
                
                <p className="font-tamil text-textSecondary text-sm mb-8 leading-relaxed flex-1">
                  {mode.desc}
                </p>
                
                <button 
                  onClick={() => navigate('/test/play')}
                  className="w-full bg-glass border border-glass text-white font-tamil py-3 rounded-xl flex items-center justify-center gap-3 group-hover:bg-white/10 group-hover:border-white/20 transition-all font-bold"
                >
                  {mode.actionText} <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
             </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Test;
