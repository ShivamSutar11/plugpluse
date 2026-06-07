import React from 'react';
import { Header } from './Header';
import { BottomNavigation } from './BottomNavigation';
import { Outlet, useLocation } from 'react-router-dom';

export const Layout = () => {
  const location = useLocation();
  const hideNav = location.pathname === '/' || location.pathname === '/onboarding';

  return (
    <div className="app-container">
      {!hideNav && <Header />}
      <main className={!hideNav ? 'page-content' : ''}>
        <Outlet />
      </main>
      {!hideNav && <BottomNavigation />}
    </div>
  );
};
