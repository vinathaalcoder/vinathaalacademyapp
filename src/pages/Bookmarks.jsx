import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBookOpen, FiGlobe, FiClock, FiTrash2 } from 'react-icons/fi';
import { GlassCard } from '../components/ui/Card';

function Bookmarks() {
  const [activeTab, setActiveTab] = useState('study');

  const tabs = [
    { id: 'study', label: 'கேள்விகள்', icon: <FiBookOpen /> },
    { id: 'news', label: 'செய்திகள்', icon: <FiGlobe /> },
    { id: 'pyq', label: 'பழைய வினாக்கள்', icon: <FiClock /> },
  ];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 md:pb-8 pt-6">
      <h1 className="font-tamil text-3xl font-bold text-white mb-8 text-center">உங்கள் சேமிப்புகள்</h1>

      <div className="flex bg-darkBg/80 border border-glass rounded-xl p-1 w-full max-w-md mx-auto mb-8 shadow-inner">
         {tabs.map(t => (
            <button 
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-lg font-tamil font-bold text-xs transition-all ${activeTab===t.id ? 'bg-primary text-white shadow-[0_0_10px_rgba(255,107,0,0.4)]' : 'text-textSecondary hover:text-white'}`}
            >
              <div className="text-xl">{t.icon}</div>
              {t.label}
            </button>
         ))}
      </div>

      <div className="space-y-4">
        {activeTab === 'study' ? (
          <GlassCard className="p-6 border-l-4 border-l-primary flex justify-between items-start">
             <div>
               <p className="font-tamil text-xs text-textSecondary mb-2">சிந்து சமவெளி நாகரிகம்</p>
               <h3 className="font-tamil text-lg font-bold text-white mb-2 leading-relaxed">சிந்து சமவெளி நாகரிகத்தில் கண்டுபிடிக்கப்பட்ட மிகப்பெரிய நகரம் எது?</h3>
               <p className="font-tamil font-bold text-success">✅ விடை: மொகஞ்சதாரோ</p>
             </div>
             <button className="text-error/70 hover:text-error p-2 bg-error/10 rounded-lg transition-colors ml-4 shrink-0">
                <FiTrash2 />
             </button>
          </GlassCard>
        ) : activeTab === 'news' ? (
          <GlassCard className="p-6 border-l-4 border-l-blue-500 flex justify-between items-start">
             <div>
               <p className="font-tamil text-xs bg-blue-500/20 text-blue-500 px-2 py-1 rounded w-max mb-2">TNPSC தொடர்பு: அறிவியல்</p>
               <h3 className="font-tamil text-lg font-bold text-white mb-2 leading-relaxed">புதிய இஸ்ரோ ராக்கெட் திட்டம் அறிவிப்பு</h3>
               <p className="font-tamil text-sm text-textSecondary line-clamp-2">இந்திய விண்வெளி ஆராய்ச்சி மையம் ககன்யான் திட்டத்தின் அடுத்தக்கட்ட சோதனையை வெற்றிகரமாக முடித்துள்ளது.</p>
             </div>
             <button className="text-error/70 hover:text-error p-2 bg-error/10 rounded-lg transition-colors ml-4 shrink-0">
                <FiTrash2 />
             </button>
          </GlassCard>
        ) : (
          <GlassCard className="p-6 border-l-4 border-l-secondary flex justify-between items-start">
             <div>
               <div className="flex gap-2 mb-2">
                 <span className="bg-darkBg text-xs font-bold font-mono px-2 py-1 rounded text-white border border-glass">2022</span>
                 <span className="bg-glass text-xs font-bold font-tamil px-2 py-1 rounded text-secondary border border-glass">தமிழ்</span>
               </div>
               <h3 className="font-tamil text-lg font-bold text-white mb-2 leading-relaxed">சிலப்பதிகாரம் என்ற நூலின் ஆசிரியர் யார்?</h3>
               <p className="font-tamil font-bold text-success">✅ விடை: இளங்கோவடிகள்</p>
             </div>
             <button className="text-error/70 hover:text-error p-2 bg-error/10 rounded-lg transition-colors ml-4 shrink-0">
                <FiTrash2 />
             </button>
          </GlassCard>
        )}
      </div>
    </div>
  );
}

export default Bookmarks;
