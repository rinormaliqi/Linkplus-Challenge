import { motion } from 'framer-motion';
import FormInput from '../forms/FormInput';

const PersonalInfoSection = ({ formData, errors, handleChange }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.1 }}
    className="bg-blue-50 rounded-lg p-6"
  >
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInput
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
        placeholder="Enter full name"
      />
      
      <FormInput
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Enter username (optional)"
        helperText="Leave blank to auto-generate from name"
      />
      
      <FormInput
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
        placeholder="Enter email address"
      />
      
      <FormInput
        label="Phone"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Enter phone number (optional)"
      />
      
      <div className="md:col-span-2">
        <FormInput
          label="Website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="Enter website URL (optional)"
        />
      </div>
    </div>
  </motion.div>
);

export default PersonalInfoSection;