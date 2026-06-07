import React from 'react';
import { Bell, MapPin, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../../context/MockDataContext';
import './layout.css';

export const Header = () => {
  const navigate = useNavigate();
  const { user } = useMockData();

  return (
    <header className="app-header glass-panel flex-between">
      <div className="flex-center gap-2">
        <Zap className="text-primary" size={24} />
        <h1 className="text-xl font-bold text-gradient">FlashCharge</h1>
      </div>
      <div className="flex-center gap-4">
        <div className="flex-center gap-1 text-sm bg-surface rounded-full px-3 py-1 border border-border cursor-pointer" onClick={() => navigate('/wallet')}>
          <Zap size={14} className="text-primary" />
          <span className="font-bold">{user.flashCoins}</span>
        </div>
        <button className="relative" onClick={() => navigate('/notifications')}>
          <Bell size={24} className="text-muted hover:text-primary transition-fast" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background"></span>
        </button>
      </div>
    </header>
  );
};
