import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FcGoogle } from 'react-icons/fc';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';

function Login() {
  const [isEmailLogin, setIsEmailLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginWithGoogle, loginWithEmail } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      await loginWithGoogle();
      // On real app we'd check if first time login to route to /setup-profile
      navigate('/setup-profile');
    } catch (error) {
      console.error(error);
    }
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
      // Admin dashboard if admin, else home/profile setup
      if (email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/setup-profile');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 realtive overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animation-delay-2000"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card w-full max-w-md p-8 sm:p-10 relative z-10 border-primary/20 before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:pointer-events-none"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-[0_0_30px_rgba(255,107,0,0.6)] mb-6 ring-4 ring-darkBg/50 transform rotate-3"
          >
            V
          </motion.div>
          <h1 className="font-heading text-3xl font-bold tracking-wider text-white mb-2 heading-glow">VINATHAAL</h1>
          <p className="font-tamil text-primary text-xl font-bold">அகாடமி</p>
          <p className="font-tamil text-textSecondary text-sm mt-3">TNPSC Group 4 EXAM PREPARATION PORTAL</p>
        </div>

        <AnimatePresence mode="wait">
          {!isEmailLogin ? (
            <motion.div
              key="social-login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <button 
                onClick={handleGoogleSignIn}
                className="w-full bg-white text-darkBg font-medium py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all hover:-translate-y-1 shadow-lg"
              >
                <FcGoogle className="text-2xl" />
                <span>Google மூலம் உள்நுழைக</span>
              </button>
              
              <div className="relative py-4 flex items-center">
                <div className="flex-grow border-t border-glass"></div>
                <span className="flex-shrink-0 mx-4 text-textSecondary text-xs">அல்லது</span>
                <div className="flex-grow border-t border-glass"></div>
              </div>

              <button 
                onClick={() => setIsEmailLogin(true)}
                className="w-full bg-glass text-white border border-glass font-medium py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all"
              >
                <FiMail className="text-xl" />
                <span>மின்னஞ்சல் மூலம் உள்நுழைக</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="email-login"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiMail className="text-textSecondary" />
                  </div>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="மின்னஞ்சல் முகவரி"
                    className="w-full bg-darkBg/50 border border-glass text-white text-sm rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent block pl-12 p-3.5 transition-all"
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FiLock className="text-textSecondary" />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="கடவுச்சொல்"
                    className="w-full bg-darkBg/50 border border-glass text-white text-sm rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent block pl-12 p-3.5 transition-all"
                  />
                </div>
                
                <button type="submit" className="w-full btn-primary flex justify-center items-center gap-2 mt-6">
                  <span>உள்நுழைக</span>
                  <FiArrowRight />
                </button>
                
                <button 
                  type="button" 
                  onClick={() => setIsEmailLogin(false)}
                  className="w-full text-center text-textSecondary text-sm hover:text-white mt-4 transition-colors p-2"
                >
                  ← பின் செல்ல
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default Login;
