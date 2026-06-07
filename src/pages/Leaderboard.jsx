import React, { useState } from 'react';
import { Trophy, Medal, MapPin } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { MOCK_LEADERBOARD } from '../data/mockData';

export const Leaderboard = () => {
  const [tab, setTab] = useState('weekly');

  return (
    <div className="p-4">
      <div className="text-center mb-6 mt-4">
        <h2 className="text-2xl font-bold">Community Leaders</h2>
        <p className="text-muted mt-1">Top contributors earning Flash Coins</p>
      </div>

      <div className="flex bg-surface rounded-lg p-1 mb-6 border border-border">
        <button 
          className={`flex-1 py-2 rounded-md text-sm font-bold ${tab === 'weekly' ? 'bg-primary text-black' : 'text-muted'}`}
          onClick={() => setTab('weekly')}
        >
          Weekly Top
        </button>
        <button 
          className={`flex-1 py-2 rounded-md text-sm font-bold ${tab === 'local' ? 'bg-primary text-black' : 'text-muted'}`}
          onClick={() => setTab('local')}
        >
          Local Experts
        </button>
      </div>

      <div className="flex-col gap-3">
        {MOCK_LEADERBOARD.map((user, index) => (
          <Card 
            key={user.name} 
            className={`flex items-center justify-between p-4 ${user.isCurrentUser ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(0,255,102,0.1)]' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="font-bold text-lg w-6 text-center text-muted">
                {index === 0 ? <Trophy size={24} className="text-yellow-400 mx-auto" /> : 
                 index === 1 ? <Medal size={24} className="text-gray-300 mx-auto" /> :
                 index === 2 ? <Medal size={24} className="text-amber-600 mx-auto" /> : 
                 `#${user.rank}`}
              </div>
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full bg-surface-hover border border-border" />
              <div>
                <div className="font-bold">{user.name} {user.isCurrentUser && '(You)'}</div>
                {tab === 'local' && <div className="text-xs text-muted flex items-center mt-1"><MapPin size={12} className="mr-1"/> Downtown Area</div>}
              </div>
            </div>
            <div className="font-bold text-primary">
              {user.points} pts
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
