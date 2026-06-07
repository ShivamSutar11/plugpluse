import React from 'react';
import { Zap, Wallet, Trophy, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './layout.css';

export const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/home', icon: Zap, label: 'Chargers' },
    { path: '/wallet', icon: Wallet, label: 'Wallet' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaders' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav glass-panel">
      {navItems.map((item) => {
        const isActive = location.pathname.startsWith(item.path);
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <Icon size={24} className={isActive ? 'text-primary' : 'text-muted'} />
            <span className={`text-xs mt-1 ${isActive ? 'text-primary font-bold' : 'text-muted'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
