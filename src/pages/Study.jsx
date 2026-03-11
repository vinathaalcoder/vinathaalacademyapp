import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TopicCard } from '../components/ui/Card';

// Comprehensive Study Data derived from TNPSC Group 4 Syllabus
const studyData = {
  tamil: {
    name: 'பொது தமிழ்',
    sections: [
      {
        title: 'இலக்கணம்',
        topics: [
          { id: 't_g_1', name: 'எழுத்திலக்கணம்', icon: '🔤', count: 50, completed: true },
          { id: 't_g_2', name: 'சொல்லிலக்கணம்', icon: '📝', count: 75, completed: false },
          { id: 't_g_3', name: 'பொருளிலக்கணம்', icon: '💡', count: 40, completed: false },
          { id: 't_g_4', name: 'யாப்பிலக்கணம்', icon: '🎵', count: 35, completed: false },
          { id: 't_g_5', name: 'அணியிலக்கணம்', icon: '🌸', count: 30, completed: false },
        ]
      },
      {
        title: 'இலக்கியம்',
        topics: [
          { id: 't_l_1', name: 'சங்க இலக்கியம்', icon: '📜', count: 120, completed: false },
          { id: 't_l_2', name: 'திருக்குறள்', icon: '📖', count: 150, completed: true },
          { id: 't_l_3', name: 'பக்தி இலக்கியம்', icon: '🙏', count: 80, completed: false },
          { id: 't_l_4', name: 'நவீன இலக்கியம்', icon: '✍️', count: 45, completed: false },
        ]
      }
    ]
  },
  gk: {
    name: 'பொது அறிவு',
    sections: [
      {
        title: 'அறிவியல்',
        topics: [
          { id: 'g_s_1', name: 'பேரண்டம்', icon: '🌌', count: 30, completed: false },
          { id: 'g_s_2', name: 'மின்னியல்', icon: '⚡', count: 25, completed: true },
          { id: 'g_s_3', name: 'பொருள் பண்புகள்', icon: '🔬', count: 40, completed: false },
          { id: 'g_s_4', name: 'மனித நோய்கள்', icon: '💊', count: 60, completed: false },
        ]
      },
      {
        title: 'இந்திய வரலாறு',
        topics: [
          { id: 'g_h_1', name: 'சிந்து சமவெளி', icon: '🏺', count: 45, completed: false },
          { id: 'g_h_2', name: 'முகலாயர்கள்', icon: '🕌', count: 55, completed: false },
          { id: 'g_h_3', name: 'சுதந்திர இயக்கம்', icon: '🇮🇳', count: 100, completed: true },
        ]
      },
      {
        title: 'இந்திய அரசியல்',
        topics: [
          { id: 'g_p_1', name: 'அரசியலமைப்பு', icon: '📜', count: 80, completed: false },
          { id: 'g_p_2', name: 'பஞ்சாயத்து ராஜ்', icon: '🏘️', count: 20, completed: false },
          { id: 'g_p_3', name: 'அடிப்படை உரிமைகள்', icon: '🔰', count: 40, completed: false },
        ]
      }
    ]
  },
  maths: {
    name: 'கணிதம்',
    sections: [
      {
        title: 'கணிதம் & திறனறிதல்',
        topics: [
          { id: 'm_1', name: 'சதவீதம்', icon: '📊', count: 60, completed: true },
          { id: 'm_2', name: 'மீ.பொ.ம & மீ.பொ.வ', icon: '🔗', count: 45, completed: false },
          { id: 'm_3', name: 'தனி & கூட்டு வட்டி', icon: '🏦', count: 50, completed: false },
          { id: 'm_4', name: 'நேரம் வேலை', icon: '⏱️', count: 40, completed: false },
          { id: 'm_5', name: 'எண் தொடர்', icon: '🧩', count: 35, completed: false },
          { id: 'm_6', name: 'இரத்த உறவுகள்', icon: '👨‍👩‍👧', count: 20, completed: false },
        ]
      }
    ]
  }
};

function Study() {
  const [activeTab, setActiveTab] = useState('tamil');
  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 md:pb-8">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-tamil text-3xl font-bold text-white mb-2">பாடம் படி</h1>
          <p className="text-textSecondary text-sm">தேர்வுக்கு தேவையான அனைத்து குறிப்புகளும்</p>
        </div>
        
        {/* Overall Progress */}
        <div className="bg-darkBg/50 border border-glass rounded-xl p-3 flex items-center gap-4">
          <div className="w-12 h-12 relative flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-darkBg border-glass" />
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray="125" strokeDashoffset="90" className="text-primary transition-all duration-1000" />
            </svg>
            <span className="absolute text-xs font-bold font-mono">25%</span>
          </div>
          <div>
            <p className="font-tamil text-sm text-white font-bold">மொத்த நிறைவு</p>
            <p className="text-xs text-textSecondary">5/20 தலைப்புகள்</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex w-full mb-8 bg-glass p-1 rounded-xl glass-card overflow-x-auto hide-scrollbar">
        {Object.entries(studyData).map(([key, data]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 py-3 px-6 rounded-lg font-tamil font-bold text-sm min-w-[120px] transition-all duration-300 relative ${
              activeTab === key ? 'text-white' : 'text-textSecondary hover:text-white'
            }`}
          >
            {activeTab === key && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary/80 rounded-lg shadow-[0_0_15px_#FF6B00] z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{data.name}</span>
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          {studyData[activeTab].sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="font-tamil font-bold text-primary text-xl mb-4 flex items-center gap-2">
                <div className="w-2 h-6 bg-primary rounded-full"></div>
                {section.title}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {section.topics.map((topic) => (
                  <TopicCard 
                    key={topic.id}
                    title={topic.name}
                    icon={topic.icon}
                    count={topic.count}
                    isCompleted={topic.completed}
                    onClick={() => navigate(`/study/${activeTab}/${topic.id}`)}
                  />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}

export default Study;
