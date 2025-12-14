import { useLogto } from '@logto/react';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from './authStore';

function PrivateChild() {
  const { getAccessToken, getIdToken, signOut } = useLogto();
  const token = useAuthStore(s => s.token);
  const idToken = useAuthStore(s => s.idToken);
  const suicide = useAuthStore(s => s.suicide);
  const fetchToken = useAuthStore(s => s.fetchToken);
  const logout = useAuthStore(s => s.logout);

  useEffect(() => {
    let active = true;
    const ft = async () => await fetchToken(getAccessToken, getIdToken);

    if (active) {
      ft();
    }

    return () => { active = false; }
  }, [token, idToken, fetchToken, getAccessToken, getIdToken]);

  useEffect(() => {
    let active = true;
    const ft = async () => await logout(signOut);

    if (suicide) {
      ft();
    }

    return () => { active = false; }
  }, [suicide]);

  return <Outlet />;
};

export default function PrivateRoute() {
  const { isAuthenticated, isLoading, signIn, signOut, error } = useLogto();
  const logout = useAuthStore(s => s.logout);
  const login = useAuthStore(s => s.login);
  const suicide = useAuthStore(s => s.suicide);
  const { pathname } = useLocation();

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if(error) {
    logout(signOut, pathname);
    return <></>;
  }

  if (!isAuthenticated && !suicide) {
    login(signIn, pathname);
    return <></>;
  }

  return <PrivateChild />;
};