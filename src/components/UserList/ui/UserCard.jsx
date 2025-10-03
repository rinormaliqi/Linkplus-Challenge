import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const UserCard = ({ user, onDelete }) => (
  <motion.div
    variants={containerVariants}
    layout
    initial="hidden"
    animate="visible"
    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className={`bg-white rounded-xl shadow-lg overflow-hidden border-2 transition-all duration-300 ${
      user.isLocal 
        ? 'border-green-200 hover:shadow-green-200 hover:shadow-lg' 
        : 'border-gray-100 hover:shadow-xl'
    }`}
  >
    {user.isLocal && (
      <div className="bg-green-500 text-white px-3 py-1 text-xs font-medium text-center">
        🟢 Local User
      </div>
    )}
    
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
            user.isLocal 
              ? 'bg-gradient-to-br from-green-500 to-blue-500' 
              : 'bg-gradient-to-br from-blue-500 to-purple-600'
          }`}
        >
          {user.name.charAt(0)}
        </motion.div>
        <div className="flex space-x-2">
          <Link
            to={`/user/${user.id}`}
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200 p-1 rounded hover:bg-blue-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </Link>
          <button
            onClick={() => onDelete(user.id)}
            className="text-red-600 hover:text-red-800 transition-colors duration-200 p-1 rounded hover:bg-red-50"
            title={user.isLocal ? "Delete local user" : "Remove from list"}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
        {user.name}
        {user.isLocal && (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
            New
          </span>
        )}
      </h3>
      <p className="text-gray-600 mb-2 flex items-center">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        {user.email}
      </p>
      <p className="text-gray-600 flex items-center">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        {user.company?.name || 'No company'}
      </p>
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          ID: {user.id} {user.isLocal && '(Local)'}
        </p>
      </div>
    </div>
  </motion.div>
);

export default UserCard;