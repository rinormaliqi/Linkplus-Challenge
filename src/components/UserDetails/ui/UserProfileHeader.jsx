import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const UserProfileHeader = ({ user, isLocalUser }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="max-w-6xl mx-auto"
  >
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg ${
            isLocalUser 
              ? 'bg-gradient-to-br from-green-500 to-blue-500' 
              : 'bg-gradient-to-br from-blue-500 to-purple-600'
          }`}
        >
          {user.name.charAt(0)}
        </motion.div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <h1 className="text-4xl font-bold text-gray-800">{user.name}</h1>
            {isLocalUser && (
              <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                Local User
              </span>
            )}
          </div>
          <p className="text-xl text-gray-600 mb-2">@{user.username}</p>
          <p className="text-lg text-blue-600 mb-4">{user.email}</p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Back to List
            </Link>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export default UserProfileHeader;