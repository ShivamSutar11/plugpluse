import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Activity, AlertTriangle, Info, Gift, MessageSquare } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { MOCK_NOTIFICATIONS } from '../data/mockData';
import { useMockData } from '../context/MockDataContext';

export const Notifications = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('notifications');
  const { activityFeed } = useMockData();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'alert': return <AlertTriangle size={20} className="text-offline" />;
      case 'reward': return <Gift size={20} className="text-primary" />;
      default: return <Info size={20} className="text-blue-400" />;
    }
  };

  return (
    <div className="p-4 pt-6 bg-background min-h-screen">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 bg-surface rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Updates</h2>
      </div>

      <div className="flex bg-surface rounded-lg p-1 mb-6 border border-border">
        <button 
          className={`flex-1 flex-center py-2 rounded-md text-sm font-bold ${tab === 'notifications' ? 'bg-primary text-black' : 'text-muted'}`}
          onClick={() => setTab('notifications')}
        >
          <Bell size={16} className="mr-2" /> Notifications
        </button>
        <button 
          className={`flex-1 flex-center py-2 rounded-md text-sm font-bold ${tab === 'activity' ? 'bg-primary text-black' : 'text-muted'}`}
          onClick={() => setTab('activity')}
        >
          <Activity size={16} className="mr-2" /> Community Feed
        </button>
      </div>

      <div className="flex-col gap-3">
        {tab === 'notifications' ? (
          MOCK_NOTIFICATIONS.map(notif => (
            <Card key={notif.id} className={`flex gap-4 p-4 border ${notif.read ? 'border-transparent' : 'border-primary/50 bg-primary/5'}`}>
              <div className="shrink-0 mt-1">
                {getNotificationIcon(notif.type)}
              </div>
              <div>
                <div className="font-bold mb-1 flex items-center gap-2">
                  {notif.title}
                  {!notif.read && <span className="w-2 h-2 bg-primary rounded-full"></span>}
                </div>
                <div className="text-sm text-muted mb-2">{notif.message}</div>
                <div className="text-xs text-muted/60">{notif.time}</div>
              </div>
            </Card>
          ))
        ) : (
          activityFeed.map(activity => (
            <Card key={activity.id} className="flex gap-4 p-4 border-transparent">
              <img src={activity.avatar} alt={activity.user} className="w-10 h-10 rounded-full bg-surface-hover shrink-0" />
              <div className="flex-1">
                <div className="text-sm">
                  <span className="font-bold">{activity.user}</span>{' '}
                  <span className="text-muted">{activity.action}</span>{' '}
                  <span className="font-bold text-white">{activity.target}</span>
                </div>
                <div className="text-xs text-muted/60 mt-1 mb-3">{activity.time}</div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-1 text-xs text-muted hover:text-primary transition-colors">
                    <AlertTriangle size={14} /> Helpful
                  </button>
                  <button className="flex items-center gap-1 text-xs text-muted hover:text-primary transition-colors">
                    <MessageSquare size={14} /> Comment
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
