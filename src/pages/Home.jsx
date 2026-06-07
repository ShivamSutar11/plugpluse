import React, { useState, useEffect } from 'react';
import { useMockData } from '../context/MockDataContext';
import { fetchRealChargers } from '../services/googlePlaces';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { 
  Search, SlidersHorizontal, Zap, Shield, 
  CheckCircle2, MapPin, Activity, Star, Loader2, AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

export const Home = () => {
  const { chargers, user, activityFeed, addRealChargers } = useMockData();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All Chargers');
  const [searchQuery, setSearchQuery] = useState('pune');
  const [selectedCity, setSelectedCity] = useState('pune');

  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);
  const [fetchedCities, setFetchedCities] = useState(new Set());

  const supportedCities = ['kolhapur', 'pune', 'mumbai', 'bangalore', 'delhi', 'hyderabad'];
  
  // Determine active city based on search query
  const isCitySearch = supportedCities.includes(searchQuery.toLowerCase().trim());
  
  // Update selected city if query matches
  useEffect(() => {
    if (isCitySearch) {
      setSelectedCity(searchQuery.toLowerCase().trim());
    }
  }, [isCitySearch, searchQuery]);

  // Fetch real Google Places API data when city changes
  useEffect(() => {
    const fetchApi = async () => {
      if (fetchedCities.has(selectedCity)) return;

      setIsLoadingApi(true);
      setApiFailed(false);
      try {
        const results = await fetchRealChargers(selectedCity);
        addRealChargers(results);
        setFetchedCities(prev => new Set([...prev, selectedCity]));
      } catch (e) {
        console.error('Google API Error:', e);
        setApiFailed(true);
      } finally {
        setIsLoadingApi(false);
      }
    };
    
    if (selectedCity) {
      fetchApi();
    }
  }, [selectedCity, fetchedCities, addRealChargers]);

  const activeCity = selectedCity;

  // 1. Base Filter (City)
  let displayChargers = chargers.filter(c => c.city === activeCity);

  // Text search filter (if typing something specific inside the city)
  if (searchQuery.trim() !== '' && !isCitySearch) {
    const q = searchQuery.toLowerCase().trim();
    displayChargers = displayChargers.filter(c => 
      c.name.toLowerCase().includes(q) || 
      (c.network && c.network.toLowerCase().includes(q))
    );
  }

  // Status Chip filter
  displayChargers = displayChargers.filter(c => {
    if (activeFilter === 'All Chargers') return true;
    if (activeFilter === 'Fast Charging') {
      const speedValue = parseInt(c.speed.replace(/\D/g, '')) || 0;
      return speedValue >= 100;
    }
    if (activeFilter === 'Working Only') return c.status === 'working';
    if (activeFilter === 'Available Now') return c.slots.available > 0;
    return true;
  });


  const getStatusColorClass = (status, isUnverified) => {
    if (isUnverified) return 'text-muted';
    switch (status) {
      case 'working': return 'text-working';
      case 'busy': return 'text-busy';
      case 'offline': return 'text-offline';
      default: return 'text-muted';
    }
  };

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  const workingChargers = chargers.filter(c => c.status === 'working').length;
  const availableChargers = chargers.filter(c => c.slots.available > 0).length;
  const verificationsToday = 142 + user.verifiedReports; 

  const filters = ['All Chargers', 'Fast Charging', 'Working Only', 'Available Now'];

  return (
    <div className="home-container overflow-y-auto pb-24">
      
      {/* 1. Search Bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 bg-surface border border-border rounded-lg flex items-center px-3 focus-within:border-primary transition-colors">
          <Search size={20} className="text-muted mr-2 shrink-0" />
          <input 
            type="text" 
            placeholder="Search city or charger..." 
            className="bg-transparent border-none text-white w-full py-3 focus:outline-none focus:border-transparent p-0"
            style={{ padding: 0 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button 
          className="bg-surface border border-border rounded-lg p-3 flex-center text-primary hover:bg-surface-hover transition-colors"
          onClick={() => navigate('/search')}
        >
          <SlidersHorizontal size={24} />
        </button>
      </div>

      {/* City Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {supportedCities.map(city => (
          <Badge 
            key={city}
            variant={activeCity === city ? 'primary' : 'default'} 
            className={`whitespace-nowrap px-4 py-2 cursor-pointer transition-colors ${activeCity !== city ? 'border border-border' : ''}`}
            onClick={() => { setSelectedCity(city); setSearchQuery(city); }}
          >
            {capitalize(city)}
          </Badge>
        ))}
      </div>

      {/* API Fallback Banner */}
      {apiFailed && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 p-3 rounded-lg mb-4 text-sm flex gap-2 items-start">
          <AlertTriangle size={18} className="shrink-0 mt-0.5" />
          <div>Could not load real stations (API Key missing). Showing demo data.</div>
        </div>
      )}

      {/* 2. Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <Card className="p-3 flex-col border-transparent">
          <div className="text-xs text-muted mb-1 flex items-center gap-1"><Zap size={14} className="text-working"/> Working (Global)</div>
          <div className="text-2xl font-bold">{workingChargers}</div>
        </Card>
        <Card className="p-3 flex-col border-transparent">
          <div className="text-xs text-muted mb-1 flex items-center gap-1"><CheckCircle2 size={14} className="text-blue-400"/> Available (Global)</div>
          <div className="text-2xl font-bold">{availableChargers}</div>
        </Card>
        <Card className="p-3 flex-col border-transparent">
          <div className="text-xs text-muted mb-1 flex items-center gap-1"><Shield size={14} className="text-primary"/> Verifications Today</div>
          <div className="text-xl font-bold">{verificationsToday}</div>
        </Card>
        <Card className="p-3 flex-col border-primary/30 bg-primary/5" onClick={() => navigate('/wallet')}>
          <div className="text-xs text-primary mb-1 flex items-center gap-1"><Star size={14}/> Your Flash Coins</div>
          <div className="text-xl font-bold text-gradient">{user.flashCoins}</div>
        </Card>
      </div>

      {/* 3. Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {filters.map(filter => (
          <Badge 
            key={filter}
            variant={activeFilter === filter ? 'primary' : 'default'} 
            className={`whitespace-nowrap px-4 py-2 cursor-pointer transition-colors ${activeFilter !== filter ? 'border border-border' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </Badge>
        ))}
      </div>

      {/* 4. Nearby Charging Stations List */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <MapPin size={20} className="text-primary" /> 
            Showing chargers near {capitalize(activeCity)}
          </h2>
          {isLoadingApi && <Loader2 size={16} className="text-primary animate-spin" />}
        </div>
        
        <div className="flex flex-col gap-4">
          {displayChargers.length === 0 && !isLoadingApi ? (
            <div className="text-center text-muted p-8 bg-surface rounded-lg">No charging stations found for this location.</div>
          ) : (
            displayChargers.map(charger => {
              const isUnverified = charger.reviews === 0;
              return (
              <Card key={charger.id} className="border-border p-3 hover:border-primary transition-colors">
                {/* Header: Name, Status, Distance */}
                <div className="mb-2">
                  <h3 className="font-bold text-base leading-tight text-white">{charger.name}</h3>
                  <div className="text-muted text-xs flex items-center gap-1.5 mt-1">
                    <span className={`font-bold ${getStatusColorClass(charger.status, isUnverified)}`}>
                      {isUnverified ? 'Unknown' : capitalize(charger.status)}
                    </span>
                    <span>•</span>
                    <span>{charger.distance} away</span>
                    {charger.isRealApi && (
                      <>
                        <span>•</span>
                        <span className="text-primary/70 italic flex items-center gap-1 text-[10px]"><MapPin size={10} /> Real API</span>
                      </>
                    )}
                  </div>
                </div>
                
                {/* Compact Icons Grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-2 text-sm bg-surface/50 p-2 rounded-lg mb-3">
                  <div className="flex items-center gap-1"><span className="text-primary">⚡</span> {charger.speed}</div>
                  <div className="flex items-center gap-1">🚗 {charger.slots.available}/{charger.slots.total} Available</div>
                  <div className="flex items-center gap-1">👥 Queue: {charger.queue.count}</div>
                  <div className="flex items-center gap-1 text-muted">₹ {charger.price.replace('₹', '').replace('/ kWh', '')}/kWh</div>
                </div>

                {/* Trust & Safety Scores */}
                {isUnverified ? (
                  <div className="text-sm text-muted mb-4 px-1 italic">
                    No community verification yet. Be the first to verify.
                  </div>
                ) : (
                  <div className="flex justify-between items-end text-xs text-muted mb-3 px-1">
                    <div className="flex flex-col gap-0.5">
                      <div className="text-[10px] uppercase">Status based on user reports</div>
                      <span className="text-blue-400 font-bold">Confidence: {charger.confidenceScore}%</span>
                      <span className="text-yellow-400 font-bold">Safety: {charger.safetyScore}/5</span>
                    </div>
                    <div className="text-right">
                      Last checked by users:<br/><span className="text-white">{charger.lastVerified}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <Button variant="secondary" size="sm" onClick={() => navigate(`/charger/${charger.id}`)}>
                    View Details
                  </Button>
                  <Button size="sm" onClick={() => navigate(`/report/${charger.id}`)} className="flex-center gap-1">
                    <CheckCircle2 size={14} /> Verify
                  </Button>
                </div>
              </Card>
            )})
          )}
          {isLoadingApi && displayChargers.length === 0 && (
            <div className="flex-center p-8 bg-surface rounded-lg">
              <Loader2 size={24} className="text-primary animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* 5. Recent Community Updates */}
      <div>
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Activity size={20} className="text-primary" /> Recent Community Updates
        </h2>
        <Card className="flex flex-col border-transparent p-0 overflow-hidden">
          {activityFeed.slice(0, 5).map((activity, index) => (
            <div key={activity.id} className={`flex gap-3 items-start p-4 ${index !== activityFeed.slice(0, 5).length - 1 ? 'border-b border-border/50' : ''}`}>
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <div className="text-sm flex-1">
                <span className="text-white">{activity.user}</span> <span className="text-muted">{activity.action} at</span> <span className="text-white">{activity.target}</span>
                <div className="text-xs text-primary mt-1">{activity.time}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

    </div>
  );
};
