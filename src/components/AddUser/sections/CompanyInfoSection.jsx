import { motion } from 'framer-motion';
import FormInput from '../forms/FormInput';

const CompanyInfoSection = ({ formData, handleChange }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 }}
    className="bg-purple-50 rounded-lg p-6"
  >
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Company Information (Optional)</h2>
    
    <div className="space-y-4">
      <FormInput
        label="Company Name"
        name="company.name"
        value={formData.company.name}
        onChange={handleChange}
        placeholder="Enter company name (optional)"
      />
      
      <FormInput
        label="Catch Phrase"
        name="company.catchPhrase"
        value={formData.company.catchPhrase}
        onChange={handleChange}
        placeholder="Enter company catch phrase (optional)"
      />
      
      <FormInput
        label="Business Strategy"
        name="company.bs"
        value={formData.company.bs}
        onChange={handleChange}
        placeholder="Enter business strategy (optional)"
      />
    </div>
  </motion.div>
);

export default CompanyInfoSection;