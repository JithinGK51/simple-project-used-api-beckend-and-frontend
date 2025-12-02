import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import RobotRepairAnimation from '../components/RobotRepairAnimation';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const { register } = useAuth();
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
      console.log('📝 Registering with:', {
        name: formData.name,
        email: formData.email,
        password: formData.password ? '***' : 'empty'
      });
      const result = await register(formData);
      console.log('✅ Registration successful:', result);
      setSuccess(true);
      
      // Backend returns token on registration, so redirect to dashboard
      const token = result.data?.accessToken;
      if (token) {
        console.log('✅ Token received, redirecting to dashboard...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        // No token, redirect to login
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      }
    } catch (err) {
      console.error('❌ Registration error:', err);
      console.error('❌ Error response:', err.response?.data);
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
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
        className="absolute top-20 right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 w-full max-w-md border-2 border-cyan-500/50 relative z-10"
        style={{
          boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), inset 0 0 40px rgba(6, 182, 212, 0.1)'
        }}
      >
        {/* Header Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-cyan-300 relative"
        >
          <span className="text-4xl">🤖</span>
          <motion.div
            className="absolute inset-0 bg-cyan-400 rounded-2xl"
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-center text-cyan-400 mb-2 font-mono tracking-wider"
        >
          SYSTEM REGISTRATION
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-400 mb-8 text-sm font-mono"
        >
          INITIALIZING NEW USER PROTOCOL...
        </motion.p>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-900/50 backdrop-blur-xl border-2 border-red-500/50 text-red-300 px-4 py-3 rounded-xl mb-4 shadow-lg font-mono text-sm"
          >
            ⚠️ ERROR: {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-900/50 backdrop-blur-xl border-2 border-green-500/50 text-green-300 px-4 py-3 rounded-xl mb-4 shadow-lg font-mono text-sm"
          >
            ✅ SUCCESS: Registration complete. Redirecting to dashboard...
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-cyan-400 font-bold mb-2 text-sm font-mono">
              [USER_NAME]
            </label>
            <motion.input
              whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)" }}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-xl border-2 border-cyan-500/50 text-cyan-300 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition-all shadow-lg font-mono"
              placeholder="Enter your name"
              style={{
                boxShadow: 'inset 0 0 10px rgba(6, 182, 212, 0.1)'
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-cyan-400 font-bold mb-2 text-sm font-mono">
              [EMAIL_ADDRESS]
            </label>
            <motion.input
              whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)" }}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-xl border-2 border-cyan-500/50 text-cyan-300 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition-all shadow-lg font-mono"
              placeholder="user@domain.com"
              style={{
                boxShadow: 'inset 0 0 10px rgba(6, 182, 212, 0.1)'
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="block text-cyan-400 font-bold mb-2 text-sm font-mono">
              [PASSWORD]
            </label>
            <motion.input
              whileFocus={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)" }}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
              className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-xl border-2 border-cyan-500/50 text-cyan-300 placeholder-gray-500 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition-all shadow-lg font-mono"
              placeholder="••••••••"
              style={{
                boxShadow: 'inset 0 0 10px rgba(6, 182, 212, 0.1)'
              }}
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(6, 182, 212, 0.6)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-cyan-400 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl relative overflow-hidden font-mono border-2 border-cyan-400"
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
                  PROCESSING...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  INITIATE REGISTRATION
                </>
              )}
            </span>
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center text-gray-400 mt-6 font-mono text-sm"
        >
          EXISTING USER?{' '}
          <Link
            to="/login"
            className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors underline decoration-cyan-400 underline-offset-4"
          >
            ACCESS LOGIN
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Register;
