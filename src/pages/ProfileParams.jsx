import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMapPin, FiCheckCircle } from 'react-icons/fi';

function ProfileParams() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.displayName || '');
  const [district, setDistrict] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Partial 38 Districts of TN
  const tnDistricts = [
    "சென்னை", "கோயம்புத்தூர்", "மதுரை", "திருச்சி", "சேலம்", 
    "கன்னியாகுமரி", "தஞ்சாவூர்", "திருநெல்வேலி", "வேலூர்", "ஈரோடு",
    "திருப்பூர்", "திண்டுக்கல்", "கள்ளக்குறிச்சி", "காஞ்சிபுரம்"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API savings
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card w-full max-w-md p-8 relative z-10 border-success/30"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-success/20 border border-success/50 flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(0,255,136,0.2)]">
            <FiCheckCircle className="text-3xl text-success" />
          </div>
          <h2 className="font-tamil text-2xl font-bold text-white mb-2">சுயவிவரத்தை அமைக்கவும்</h2>
          <p className="text-sm text-textSecondary">உங்கள் Vinathaal ID: <span className="text-secondary font-mono bg-darkBg px-2 py-0.5 rounded">{user?.vinaathal_id || 'VIN-XXXXXX'}</span></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="font-tamil text-sm text-textSecondary pl-1">முழு பெயர் (தமிழில் அல்லது English)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiUser className="text-textSecondary" />
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-darkBg/80 border border-glass text-white text-sm rounded-xl focus:ring-2 focus:ring-success focus:border-transparent block pl-12 p-3.5"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-tamil text-sm text-textSecondary pl-1">மாவட்டம்</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiMapPin className="text-textSecondary" />
              </div>
              <select 
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                required
                className="w-full bg-darkBg flex-1 border border-glass text-white text-sm rounded-xl focus:ring-2 focus:ring-success focus:border-transparent block pl-12 p-3.5 appearance-none"
              >
                <option value="" disabled>உங்கள் மாவட்டத்தை தேர்ந்தெடுக்கவும்</option>
                {tnDistricts.map(d => (
                  <option key={d} value={d} className="bg-darkBg text-white">{d}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-3.5 rounded-xl font-tamil font-bold text-darkBg tracking-wide transition-all mt-6 
              ${isSubmitting ? 'bg-success/50 cursor-wait' : 'bg-success hover:bg-[#33ffaa] hover:shadow-[0_0_20px_rgba(0,255,136,0.4)] hover:-translate-y-1'}`
            }
          >
            {isSubmitting ? 'சேமிக்கப்படுகிறது...' : 'உறுதி செய் மற்றும் தொடங்கு'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default ProfileParams;
