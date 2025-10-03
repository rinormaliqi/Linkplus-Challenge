// AddUser.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { addUser } from '../../store/userSlice';
import { useUserForm } from '../../hooks/useUserForm';
import PersonalInfoSection from './sections/PersonalInfoSection';
import AddressInfoSection from './sections/AddressInfoSection';
import CompanyInfoSection from './sections/CompanyInfoSection';
import FormActions from './forms/FormActions';

const AddUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { formData, errors, handleChange, validateForm } = useUserForm();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const newUser = {
        id: Date.now(),
        username: formData.username || formData.name.toLowerCase().replace(/\s+/g, ''),
        ...formData
      };
      
      dispatch(addUser(newUser));
      navigate('/');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Add New User</h1>
          <p className="text-gray-600 mb-6">
            Fill in user details. <span className="text-red-500">*</span> indicates required fields
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <PersonalInfoSection 
              formData={formData} 
              errors={errors} 
              handleChange={handleChange} 
            />
            
            <AddressInfoSection 
              formData={formData} 
              handleChange={handleChange} 
            />
            
            <CompanyInfoSection 
              formData={formData} 
              handleChange={handleChange} 
            />
            
            <FormActions onSubmit={handleSubmit} />
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AddUser;