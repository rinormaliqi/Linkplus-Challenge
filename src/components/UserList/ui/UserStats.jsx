import React from 'react';
import { motion } from 'framer-motion';

const UserStats = ({ users }) => {
  const totalUsers = users.length;
  const localUsers = users.filter(user => user.isLocal).length;
  const apiUsers = users.filter(user => !user.isLocal).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-lg shadow-md p-4 mb-6"
    >
      <div className="flex flex-wrap gap-4 justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Total Users:</span>
          <span className="font-semibold text-blue-600">{totalUsers}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Local Users:</span>
          <span className="font-semibold text-green-600">{localUsers}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">API Users:</span>
          <span className="font-semibold text-purple-600">{apiUsers}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default UserStats;