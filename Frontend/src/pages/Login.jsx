import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import RobotRepairAnimation from '../components/RobotRepairAnimation';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('📝 Submitting login form with data:', {
        email: formData.email,
        password: formData.password ? '***' : 'empty'
      });
      await login(formData);
      console.log('✅ Login successful, navigating to dashboard...');
      navigate('/dashboard');
    } catch (err) {
      console.error('❌ Login error:', err);
      console.error('❌ Error response:', err.response);
      console.error('❌ Error data:', err.response?.data);
      console.error('❌ Error status:', err.response?.status);
      
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed. Please check your credentials.';
      if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        setError('Backend is waking up (Render cold start). Please try again in 30 seconds.');
      } else if (!err.response) {
        setError('Cannot connect to backend. It may be sleeping. Please wait 30 seconds and try again.');
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Robot Repair Animation Background */}
      <RobotRepairAnimation />

      {/* Circuit Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(cyan 1px, transparent 1px),
            linear-gradient(90deg, cyan 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 w-full max-w-md border-2 border-blue-500/50 relative z-10"
        style={{
          boxShadow: '0 0 40px rgba(59, 130, 246, 0.3), inset 0 0 40px rgba(59, 130, 246, 0.1)'
        }}
      >
        {/* Header Icon */}
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
          className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-blue-300 relative"
        >
          <span className="text-4xl">🔐</span>
          <motion.div
            className="absolute inset-0 bg-blue-400 rounded-2xl"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-center text-blue-400 mb-2 font-mono tracking-wider"
        >
          SYSTEM ACCESS
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-400 mb-8 text-sm font-mono"
        >
          AUTHENTICATION PROTOCOL REQUIRED...
        </motion.p>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-red-900/50 backdrop-blur-xl border-2 border-red-500/50 text-red-300 px-4 py-3 rounded-xl mb-4 shadow-lg font-mono text-sm"
          >
            ⚠️ ERROR: {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-blue-400 font-bold mb-2 text-sm font-mono">
              [EMAIL_ADDRESS]
            </label>
            <motion.input
              whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-xl border-2 border-blue-500/50 text-blue-300 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all shadow-lg font-mono"
              placeholder="user@domain.com"
              style={{
                boxShadow: 'inset 0 0 10px rgba(59, 130, 246, 0.1)'
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-blue-400 font-bold mb-2 text-sm font-mono">
              [PASSWORD]
            </label>
            <motion.input
              whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-xl border-2 border-blue-500/50 text-blue-300 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all shadow-lg font-mono"
              placeholder="••••••••"
              style={{
                boxShadow: 'inset 0 0 10px rgba(59, 130, 246, 0.1)'
              }}
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(59, 130, 246, 0.6)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-400 hover:to-cyan-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl relative overflow-hidden font-mono border-2 border-blue-400"
          >
            {loading && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    ⚙️
                  </motion.span>
                  AUTHENTICATING...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  GRANT ACCESS
                </>
              )}
            </span>
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 mt-6 font-mono text-sm"
        >
          NEW USER?{' '}
          <Link
            to="/register"
            className="text-blue-400 font-bold hover:text-blue-300 transition-colors underline decoration-blue-400 underline-offset-4"
          >
            INITIATE REGISTRATION
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;
