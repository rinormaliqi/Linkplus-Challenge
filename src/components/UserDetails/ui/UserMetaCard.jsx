import React from 'react';
import { motion } from 'framer-motion';

const UserMetaCard = ({ user, isLocalUser }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.4 }}
    className="bg-white rounded-xl shadow-lg p-6"
  >
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Profile</h2>
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-500 font-medium">User ID</p>
          <p className="text-gray-700 font-semibold">#{user.id}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 font-medium">Username</p>
          <p className="text-gray-700 font-semibold">@{user.username}</p>
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-500 font-medium">User Type</p>
        <p className="text-gray-700 font-semibold">
          {isLocalUser ? 'Local User' : 'API User'}
        </p>
      </div>
      
      {user.address?.geo && (user.address.geo.lat || user.address.geo.lng) && (
        <div className="mt-4">
          <p className="text-sm text-gray-500 font-medium mb-2">Location Map</p>
          <div className="bg-gray-100 rounded-lg p-4 text-center">
            <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded flex items-center justify-center">
              <div className="text-center">
                <svg className="w-8 h-8 text-red-500 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <p className="text-xs text-gray-600">
                  {user.address.geo.lat && `Lat: ${user.address.geo.lat}`}
                  {user.address.geo.lat && user.address.geo.lng && ', '}
                  {user.address.geo.lng && `Lng: ${user.address.geo.lng}`}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </motion.div>
);

export default UserMetaCard;