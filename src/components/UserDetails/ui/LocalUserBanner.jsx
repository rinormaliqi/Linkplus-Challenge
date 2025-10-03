import React from 'react';
import { motion } from 'framer-motion';

const LocalUserBanner = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4"
  >
    <div className="flex items-center">
      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
      </svg>
      <p className="text-green-800 text-sm">
        This is a local user. The data is stored in your browser's localStorage and will persist between sessions.
      </p>
    </div>
  </motion.div>
);

export default LocalUserBanner;