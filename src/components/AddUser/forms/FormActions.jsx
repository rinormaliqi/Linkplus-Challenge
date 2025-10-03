import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FormActions = ({ onSubmit }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="flex gap-4 pt-4"
    >
      <button
        type="button"
        onClick={() => navigate('/')}
        className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
      >
        Cancel
      </button>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        onClick={onSubmit}
        className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
      >
        Add User
      </motion.button>
    </motion.div>
  );
};

export default FormActions;