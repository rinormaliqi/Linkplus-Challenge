import React from 'react';
import { motion } from 'framer-motion';

const ContactInfoCard = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.1 }}
    className="bg-white rounded-xl shadow-lg p-6"
  >
    <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
      <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
      Contact Information
    </h2>
    <div className="space-y-3">
      <p className="flex items-center text-gray-700">
        <span className="font-medium w-20">Email:</span>
        <a href={`mailto:${user.email}`} className="text-blue-600 hover:underline">
          {user.email}
        </a>
      </p>
      <p className="flex items-center text-gray-700">
        <span className="font-medium w-20">Phone:</span>
        {user.phone ? (
          <a href={`tel:${user.phone}`} className="text-blue-600 hover:underline">
            {user.phone}
          </a>
        ) : (
          <span className="text-gray-500">Not provided</span>
        )}
      </p>
      <p className="flex items-center text-gray-700">
        <span className="font-medium w-20">Website:</span>
        {user.website ? (
          <a 
            href={`http://${user.website}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            {user.website}
          </a>
        ) : (
          <span className="text-gray-500">Not provided</span>
        )}
      </p>
    </div>
  </motion.div>
);

export default ContactInfoCard;