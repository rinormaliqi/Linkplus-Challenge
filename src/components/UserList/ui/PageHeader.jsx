import React from 'react';
import { motion } from 'framer-motion';

const PageHeader = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-8"
  >
    <h1 className="text-4xl font-bold text-blue-500 mb-2">{title}</h1>
    <p className="text-blue-400">{subtitle}</p>
  </motion.div>
);

export default PageHeader;