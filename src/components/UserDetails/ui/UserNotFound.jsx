import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UserNotFound = () => (
  <div className="container mx-auto px-4 py-8 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">User Not Found</h2>
      <Link 
        to="/" 
        className="text-blue-600 hover:text-blue-800 font-medium"
      >
        Return to User List
      </Link>
    </motion.div>
  </div>
);

export default UserNotFound;