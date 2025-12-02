import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import RobotRepairAnimation from '../components/RobotRepairAnimation';

const Dashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center relative overflow-hidden">
        <RobotRepairAnimation />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center relative z-10"
        >
          <motion.div
            className="w-24 h-24 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full mx-auto mb-4 relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="absolute inset-0 border-4 border-transparent border-r-cyan-400 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-cyan-400 text-xl font-semibold font-mono"
          >
            LOADING SYSTEM DATA...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6 relative overflow-hidden">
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
        className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, -100, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 mb-6 border-2 border-cyan-500/50"
          style={{
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), inset 0 0 40px rgba(6, 182, 212, 0.1)'
          }}
        >
          <div className="flex justify-between items-center flex-wrap gap-4">
            <motion.h1
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              className="text-4xl font-bold text-cyan-400 flex items-center gap-3 font-mono tracking-wider"
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                🤖
              </motion.span>
              CONTROL PANEL
            </motion.h1>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(239, 68, 68, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl font-bold hover:from-red-500 hover:to-red-600 transition-all shadow-xl border-2 border-red-500 font-mono"
            >
              🚪 LOGOUT
            </motion.button>
          </div>
        </motion.div>

        {/* User Info Card */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 mb-6 border-2 border-cyan-500/50"
          style={{
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), inset 0 0 40px rgba(6, 182, 212, 0.1)'
          }}
        >
          <div className="flex items-center mb-8 flex-wrap gap-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-28 h-28 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-3xl flex items-center justify-center text-white text-5xl font-bold shadow-2xl relative border-4 border-cyan-400"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </motion.div>
              {/* Online Indicator */}
              <motion.div
                className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-gray-900"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <motion.div
                  className="absolute inset-0 bg-green-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-cyan-400 mb-2 font-mono"
              >
                WELCOME, {user?.name?.toUpperCase() || 'USER'}! 👋
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-lg font-mono"
              >
                SYSTEM STATUS: OPERATIONAL
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="border-t border-cyan-500/30 pt-6"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-2 font-mono">
              <span>📋</span> USER DATA PROTOCOL
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 30px rgba(6, 182, 212, 0.3)" }}
                className="bg-gray-800/50 backdrop-blur-xl p-5 rounded-2xl border-2 border-cyan-500/30 shadow-xl"
              >
                <p className="text-sm text-cyan-400/70 mb-2 font-medium font-mono">🆔 USER_ID</p>
                <p className="text-lg font-bold text-cyan-300 break-all font-mono">
                  {user?.id || user?._id || 'N/A'}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 30px rgba(6, 182, 212, 0.3)" }}
                className="bg-gray-800/50 backdrop-blur-xl p-5 rounded-2xl border-2 border-cyan-500/30 shadow-xl"
              >
                <p className="text-sm text-cyan-400/70 mb-2 font-medium font-mono">👤 USER_NAME</p>
                <p className="text-lg font-bold text-cyan-300 font-mono">
                  {user?.name || 'N/A'}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 30px rgba(6, 182, 212, 0.3)" }}
                className="bg-gray-800/50 backdrop-blur-xl p-5 rounded-2xl border-2 border-cyan-500/30 shadow-xl"
              >
                <p className="text-sm text-cyan-400/70 mb-2 font-medium font-mono">📧 EMAIL_ADDRESS</p>
                <p className="text-lg font-bold text-cyan-300 break-all font-mono">
                  {user?.email || 'N/A'}
                </p>
              </motion.div>

              {user?.createdAt && (
                <motion.div
                  whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 30px rgba(6, 182, 212, 0.3)" }}
                  className="bg-gray-800/50 backdrop-blur-xl p-5 rounded-2xl border-2 border-cyan-500/30 shadow-xl"
                >
                  <p className="text-sm text-cyan-400/70 mb-2 font-medium font-mono">📅 MEMBER_SINCE</p>
                  <p className="text-lg font-bold text-cyan-300 font-mono">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Status Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 p-5 bg-gradient-to-r from-green-900/30 to-cyan-900/30 backdrop-blur-xl rounded-2xl border-2 border-green-500/30 shadow-xl"
          >
            <p className="text-cyan-300 text-lg font-semibold flex items-center gap-2 font-mono">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                ✨
              </motion.span>
              SYSTEM STATUS: ALL SYSTEMS OPERATIONAL
            </p>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10, boxShadow: "0 20px 40px rgba(6, 182, 212, 0.4)" }}
            className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border-2 border-cyan-500/30"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="text-6xl mb-3"
              >
                {user ? '✅' : '❌'}
              </motion.div>
              <p className="text-cyan-300 text-lg font-semibold font-mono">ACCOUNT_ACTIVE</p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10, boxShadow: "0 20px 40px rgba(6, 182, 212, 0.4)" }}
            className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border-2 border-green-500/30"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                className="text-6xl font-bold text-green-400 mb-3 font-mono"
              >
                100%
              </motion.div>
              <p className="text-green-300 text-lg font-semibold font-mono">PROFILE_COMPLETE</p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10, boxShadow: "0 20px 40px rgba(6, 182, 212, 0.4)" }}
            className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border-2 border-purple-500/30"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                className="text-6xl mb-3"
              >
                🔒
              </motion.div>
              <p className="text-purple-300 text-lg font-semibold font-mono">SECURITY_ENABLED</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
