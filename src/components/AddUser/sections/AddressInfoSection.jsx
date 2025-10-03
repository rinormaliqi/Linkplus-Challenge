import { motion } from 'framer-motion';
import FormInput from '../forms/FormInput';

const AddressInfoSection = ({ formData, handleChange }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-green-50 rounded-lg p-6"
  >
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Address Information (Optional)</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInput
        label="Street"
        name="address.street"
        value={formData.address.street}
        onChange={handleChange}
        placeholder="Enter street (optional)"
      />
      
      <FormInput
        label="Suite"
        name="address.suite"
        value={formData.address.suite}
        onChange={handleChange}
        placeholder="Enter suite/apartment (optional)"
      />
      
      <FormInput
        label="City"
        name="address.city"
        value={formData.address.city}
        onChange={handleChange}
        placeholder="Enter city (optional)"
      />
      
      <FormInput
        label="Zipcode"
        name="address.zipcode"
        value={formData.address.zipcode}
        onChange={handleChange}
        placeholder="Enter zipcode (optional)"
      />
      
      <FormInput
        label="Latitude"
        name="address.geo.lat"
        value={formData.address.geo.lat}
        onChange={handleChange}
        placeholder="Enter latitude (optional)"
      />
      
      <FormInput
        label="Longitude"
        name="address.geo.lng"
        value={formData.address.geo.lng}
        onChange={handleChange}
        placeholder="Enter longitude (optional)"
      />
    </div>
  </motion.div>
);

export default AddressInfoSection;