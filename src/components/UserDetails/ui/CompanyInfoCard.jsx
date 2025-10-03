import React from 'react';
import { motion } from 'framer-motion';

const CompanyInfoCard = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 }}
    className="bg-white rounded-xl shadow-lg p-6"
  >
    <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
      <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
      Company
    </h2>
    <div className="space-y-4">
      {user.company ? (
        <>
          <div>
            <p className="text-gray-700 font-semibold text-lg">
              {user.company.name || 'No company name'}
            </p>
          </div>
          {user.company.catchPhrase && (
            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-gray-600 italic">"{user.company.catchPhrase}"</p>
            </div>
          )}
          {user.company.bs && (
            <div>
              <p className="text-gray-700">
                <span className="font-medium">Business:</span> {user.company.bs}
              </p>
            </div>
          )}
        </>
      ) : (
        <p className="text-gray-500">Company information not available</p>
      )}
    </div>
  </motion.div>
);

export default CompanyInfoCard;