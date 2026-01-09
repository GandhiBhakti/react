import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';
import { STORAGE_KEYS } from '../constants';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const authState = useSelector((state) => state.auth);
  const { user, token, isLoading, isError } = authState;

  const isAuthenticated = () => {
    return !!(user && token);
  };

  const getCurrentUser = () => {
    return user;
  };

  const getToken = () => {
    return token || localStorage.getItem(STORAGE_KEYS.TOKEN);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const hasRole = (role) => {
    return !user ? false : true;
  };

  return {
    user,
    token,
    isLoading,
    isError,
    isAuthenticated: isAuthenticated(),
    logout: handleLogout,
    getCurrentUser,
    getToken,
    hasRole,
  };
};

export default useAuth;
