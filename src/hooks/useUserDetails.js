import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const useUserDetails = () => {
  const { id } = useParams();
  const users = useSelector(state => state.users.list);
  const user = users.find(u => u.id.toString() === id);
  const isLocalUser = user ? (user.isLocal || user.id.toString().startsWith('local-')) : false;

  return {
    user,
    isLocalUser
  };
};