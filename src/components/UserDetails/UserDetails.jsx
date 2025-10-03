// src/components/UserDetails/UserDetails.jsx
import React from 'react';
import { useUserDetails } from '../../hooks/useUserDetails';
import UserNotFound from './ui/UserNotFound';
import UserProfileHeader from './ui/UserProfileHeader';
import ContactInfoCard from './ui/ContactInfoCard';
import AddressInfoCard from './ui/AddressInfoCard';
import CompanyInfoCard from './ui/CompanyInfoCard';
import UserMetaCard from './ui/UserMetaCard';
import LocalUserBanner from './ui/LocalUserBanner';

const UserDetails = () => {
  const { user, isLocalUser } = useUserDetails();

  if (!user) {
    return <UserNotFound />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <UserProfileHeader user={user} isLocalUser={isLocalUser} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContactInfoCard user={user} />
        <AddressInfoCard user={user} />
        <CompanyInfoCard user={user} />
        <UserMetaCard user={user} isLocalUser={isLocalUser} />
      </div>

      {isLocalUser && <LocalUserBanner />}
    </div>
  );
};

export default UserDetails;