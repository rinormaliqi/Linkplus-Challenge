import React from 'react';
import { motion } from 'framer-motion';

const AddressInfoCard = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-white rounded-xl shadow-lg p-6"
  >
    <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
      <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      Address
    </h2>
    <div className="space-y-3">
      {user.address ? (
        <>
          <p className="text-gray-700">
            <span className="font-medium">Street:</span> {user.address.street || 'Not provided'}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Suite:</span> {user.address.suite || 'Not provided'}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">City:</span> {user.address.city || 'Not provided'}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Zipcode:</span> {user.address.zipcode || 'Not provided'}
          </p>
          {user.address.geo && (user.address.geo.lat || user.address.geo.lng) && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="font-medium text-gray-700 mb-2">Geolocation:</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p className="text-gray-600">
                  <span className="font-medium">Lat:</span> {user.address.geo.lat || 'Not provided'}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Lng:</span> {user.address.geo.lng || 'Not provided'}
                </p>
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="text-gray-500">Address information not available</p>
      )}
    </div>
  </motion.div>
);

export default AddressInfoCard;