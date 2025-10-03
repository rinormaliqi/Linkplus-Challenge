import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UserCard from './UserCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const UserGrid = ({ users, onDeleteUser }) => {
  if (users.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <p className="text-gray-500 text-lg">No users found matching your search.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <AnimatePresence>
        {users.map((user) => (
          <UserCard 
            key={user.id} 
            user={user} 
            onDelete={onDeleteUser} 
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default UserGrid;