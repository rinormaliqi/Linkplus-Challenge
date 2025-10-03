import React from 'react';
import { useUsers } from '../../hooks/useUsers';
import LoadingSpinner from './ui/LoadingSpinner';
import PageHeader from './ui/PageHeader';
import UserStats from './ui/UserStats';
import SearchHeader from './ui/SearchHeader';
import UserGrid from './ui/UserGrid';

const UserList = () => {
  const {
    users,
    allUsers,
    loading,
    searchTerm,
    setSearchTerm,
    handleDelete
  } = useUsers();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader 
        title="User Management" 
        subtitle="Manage your team members efficiently" 
      />
      
      <UserStats users={allUsers} />
      
      <SearchHeader 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      
      <UserGrid 
        users={users}
        onDeleteUser={handleDelete}
      />
    </div>
  );
};

export default UserList;