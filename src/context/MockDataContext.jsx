import React, { createContext, useContext, useState } from 'react';
import { MOCK_CHARGERS, MOCK_USER, MOCK_TRANSACTIONS, MOCK_ACTIVITY_FEED } from '../data/mockData';

const MockDataContext = createContext();

export const useMockData = () => useContext(MockDataContext);

export const MockDataProvider = ({ children }) => {
  const [chargers, setChargers] = useState(MOCK_CHARGERS);
  const [user, setUser] = useState(MOCK_USER);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [activityFeed, setActivityFeed] = useState(MOCK_ACTIVITY_FEED);
  const [communityOverrides, setCommunityOverrides] = useState({});
  const [realChargers, setRealChargers] = useState([]);

  const addRealChargers = (newChargers) => {
    setRealChargers(prev => {
      const existingIds = new Set(prev.map(c => c.id));
      const uniqueNew = newChargers.filter(c => !existingIds.has(c.id));
      return [...prev, ...uniqueNew];
    });
  };

  // The unified view of all chargers (mock + real + overrides)
  const allChargers = [...chargers, ...realChargers].map(c => ({
    ...c,
    ...(communityOverrides[c.id] || {})
  }));
  
  // Store verification histories per charger. Using a simple object map.
  const [verificationHistories, setVerificationHistories] = useState({
    c1: [
      { id: 1, user: 'Rahul', text: 'marked as Working Fine', time: '1 hour ago' },
      { id: 2, user: 'Priya', text: 'uploaded photo verification', time: '2 hours ago' }
    ]
  });

  const submitVerification = (chargerId, payload) => {
    const { reportType, reportLabel, hasPhoto, hasDetails, earnedCoins } = payload;
    
    // Milestone logic
    const newVerificationCount = user.verifiedReports + 1;
    const isMilestone = newVerificationCount % 10 === 0;
    const totalCoinsEarned = earnedCoins + (isMilestone ? 20 : 0);
    
    // Update user coins and activity
    setUser(prev => ({
      ...prev,
      flashCoins: prev.flashCoins + totalCoinsEarned,
      activityScore: prev.activityScore + 2,
      verifiedReports: newVerificationCount
    }));

    // Add transaction(s)
    const newTxs = [{
      id: Date.now().toString() + '_1',
      type: 'earn',
      title: 'Charger Verification',
      amount: `+${earnedCoins}`,
      date: 'Just now'
    }];
    
    if (isMilestone) {
      newTxs.push({
        id: Date.now().toString() + '_2',
        type: 'earn',
        title: '10 Verification Milestone Bonus',
        amount: '+20',
        date: 'Just now'
      });
    }
    
    setTransactions(prev => [...newTxs, ...prev]);

    // Update charger status and verification history
    let newStatus = 'unknown';
    if (['working', 'working_fine'].includes(reportType)) newStatus = 'working';
    else if (['offline', 'safety', 'broken'].includes(reportType)) newStatus = 'offline';
    else if (['queue', 'busy', 'slow'].includes(reportType)) newStatus = 'busy';
    else newStatus = 'working'; // default fallback

    // Calculate override values
    const currentCharger = chargers.find(c => c.id === chargerId) || {};
    const previousOverride = communityOverrides[chargerId] || {};
    const oldReviews = previousOverride.reviews || currentCharger.reviews || 0;
    const oldConfidence = previousOverride.confidenceScore || currentCharger.confidenceScore || 0;

    const newOverride = {
      status: newStatus,
      lastVerified: 'Just now',
      confidenceScore: Math.min(100, oldConfidence + 10), // Boost confidence on verify
      reviews: oldReviews + 1
    };

    // Save to overrides (crucial for real API chargers)
    setCommunityOverrides(prev => ({
      ...prev,
      [chargerId]: newOverride
    }));

    // Update mock chargers list (for fallback UI)
    setChargers(prev => prev.map(c => {
      if (c.id === chargerId) {
        return { ...c, ...newOverride };
      }
      return c;
    }));

    // Add to verification history
    const historyItem = {
      id: Date.now(),
      user: 'You',
      text: `reported ${reportLabel}${hasPhoto ? ' with photo' : ''}`,
      time: 'Just now'
    };
    
    setVerificationHistories(prev => ({
      ...prev,
      [chargerId]: [historyItem, ...(prev[chargerId] || [])]
    }));

    // Add to community activity feed
    const activityItem = {
      id: Date.now().toString(),
      user: user.name,
      avatar: user.avatar,
      action: `verified status: ${reportLabel}`,
      target: chargers.find(c => c.id === chargerId)?.name || 'a charger',
      time: 'Just now',
      likes: 0
    };
    setActivityFeed(prev => [activityItem, ...prev]);
  };

  const value = {
    chargers: allChargers, // Components now consume the unified list
    user,
    transactions,
    activityFeed,
    verificationHistories,
    submitVerification,
    addRealChargers,
    communityOverrides
  };

  return (
    <MockDataContext.Provider value={value}>
      {children}
    </MockDataContext.Provider>
  );
};
