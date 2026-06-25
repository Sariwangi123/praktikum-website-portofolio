import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-label="Loading portfolio"
    >
      <div className="loader-ring" />
      <strong>Rizky Portfolio</strong>
    </motion.div>
  );
}

export default LoadingScreen;
