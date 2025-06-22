import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [loadingText, setLoadingText] = useState("Initializing Portfolio");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const texts = [
      "Initializing Portfolio",
      "Loading 3D Assets",
      "Preparing Interactive Elements",
      "Setting Up XR Experience",
      "Almost Ready"
    ];

    let currentIndex = 0;
    let progressValue = 0;

    const interval = setInterval(() => {
      progressValue += Math.random() * 20 + 5;
      if (progressValue > 100) progressValue = 100;
      
      setProgress(progressValue);
      
      if (currentIndex < texts.length - 1 && progressValue > (currentIndex + 1) * 20) {
        currentIndex++;
        setLoadingText(texts[currentIndex]);
      }
      
      if (progressValue >= 100) {
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-indigo-900 flex items-center justify-center z-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
            }}
            animate={{
              y: -50,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Loading Content */}
      <div className="relative z-10 text-center max-w-md mx-auto px-6">
        {/* Logo/Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center"
        >
          <span className="text-white font-bold text-2xl">A</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-2"
        >
          Arvind Kumar Sahu
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-cyan-300 mb-8 text-lg"
        >
          Game & XR Developer
        </motion.p>

        {/* Loading Text */}
        <motion.div
          key={loadingText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-gray-300 mb-6 text-lg"
        >
          {loadingText}
        </motion.div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-800 rounded-full h-2 mb-4 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Progress Percentage */}
        <motion.div
          className="text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {Math.round(progress)}%
        </motion.div>

        {/* Loading Spinner */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="relative">
            <motion.div
              className="w-8 h-8 border-2 border-cyan-500 rounded-full border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-0 w-8 h-8 border-2 border-blue-500 rounded-full border-b-transparent"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* Feature Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400 text-sm mb-2">Coming up:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['3D Portfolio', 'Interactive Projects', 'Award Timeline', 'Skill Visualization'].map((feature, index) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8 + index * 0.1 }}
                className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs"
              >
                {feature}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
