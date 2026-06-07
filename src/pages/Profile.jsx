import React from 'react';
import { Shield, Activity, Star, Award, Settings, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useMockData } from '../context/MockDataContext';

export const Profile = () => {
  const { user } = useMockData();
  
  const verifications = user.verifiedReports;
  const progress = verifications % 10;
  const needed = 10 - progress;

  return (
    <div className="p-4 pb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Profile</h2>
        <button className="p-2 text-muted hover:text-white"><Settings size={24} /></button>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <img src={user.avatar} alt="Avatar" className="w-20 h-20 rounded-full border-2 border-primary bg-surface p-1" />
        <div>
          <h3 className="text-xl font-bold">{user.name}</h3>
          <div className="text-primary font-medium mt-1 flex items-center gap-1">
            <Award size={16} /> Level: {user.level}
          </div>
          <div className="text-xs text-muted mt-1">Joined {user.joinedDate}</div>
        </div>
      </div>

      {/* Progress to next level */}
      <Card className="mb-6 bg-surface/50">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted">Progress to <span className="font-bold text-white">Local Expert</span></span>
          <span className="font-bold text-primary">75%</span>
        </div>
        <ProgressBar progress={75} />
        <p className="text-xs text-muted mt-3 text-center">Earn 250 more points to unlock new badges!</p>
      </Card>

      <h3 className="font-bold mb-3 mt-6">Milestone Progress</h3>
      <Card className="mb-6 border-primary/30 bg-primary/5">
        <div className="flex justify-between text-sm mb-2 font-bold">
          <span>10 Verification Bonus</span>
          <span className="text-primary">{progress}/10</span>
        </div>
        <ProgressBar progress={progress * 10} />
        <div className="text-xs text-muted mt-3 text-center">
          {needed} more {needed === 1 ? 'verification' : 'verifications'} to earn 20 bonus Flash Coins
        </div>
      </Card>

      <h3 className="font-bold mb-3">Community Reputation</h3>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="flex flex-col items-center justify-center p-4 text-center">
          <Shield size={32} className="text-blue-400 mb-2" />
          <div className="text-2xl font-bold">{user.trustScore}%</div>
          <div className="text-xs text-muted mt-1">Trust Score</div>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4 text-center">
          <Activity size={32} className="text-working mb-2" />
          <div className="text-2xl font-bold">{user.activityScore}</div>
          <div className="text-xs text-muted mt-1">Activity Score</div>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4 text-center">
          <Star size={32} className="text-yellow-400 mb-2" />
          <div className="text-2xl font-bold">{user.communityRating}/5</div>
          <div className="text-xs text-muted mt-1">Community Rating</div>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4 text-center border-primary/30">
          <div className="text-3xl font-bold text-primary mb-1">{user.verifiedReports}</div>
          <div className="text-xs text-muted">Verified Reports</div>
        </Card>
      </div>

      <h3 className="font-bold mb-3">My Vehicle</h3>
      <Card className="mb-6 flex justify-between items-center">
        <div>
          <div className="font-bold text-lg">{user.vehicle.brand} {user.vehicle.model}</div>
          <div className="text-sm text-muted mt-1">{user.vehicle.connectorType} • {user.vehicle.range}km Range</div>
        </div>
        <button className="text-primary hover:underline text-sm font-bold">Edit</button>
      </Card>

      <h3 className="font-bold mb-3">Badges Earned</h3>
      <div className="flex gap-2 flex-wrap mb-8">
        {user.badges.map(badge => (
          <div key={badge} className="px-3 py-1.5 bg-surface border border-border rounded-full text-sm font-medium flex items-center gap-1">
            <Award size={14} className="text-primary" /> {badge}
          </div>
        ))}
      </div>

      <div className="flex-col gap-2">
        {['Saved Chargers', 'Report History', 'Help & Support', 'Log Out'].map((item, i) => (
          <button key={item} className={`flex items-center justify-between w-full p-4 bg-surface rounded-lg border border-border ${i === 3 ? 'text-offline' : 'text-white'}`}>
            <span className="font-medium">{item}</span>
            <ChevronRight size={20} className="text-muted" />
          </button>
        ))}
      </div>
    </div>
  );
};
