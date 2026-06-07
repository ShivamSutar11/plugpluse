import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BatteryWarning, Navigation, Zap, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MOCK_CHARGERS } from '../data/mockData';

export const EmergencyMode = () => {
  const navigate = useNavigate();
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      // Find a highly reliable, working charger nearby
      const best = MOCK_CHARGERS.find(c => c.status === 'working' && c.reliabilityScore > 80);
      setResult(best || MOCK_CHARGERS[0]);
      setSearching(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background relative flex flex-col p-4 pt-8">
      {/* Red pulse background for emergency feel */}
      <div className="absolute top-0 left-0 w-full h-64 bg-offline opacity-10 blur-3xl pointer-events-none"></div>

      <div className="flex items-center mb-8 relative z-10">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 bg-surface rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-bold text-offline flex items-center gap-2">
          <AlertTriangle /> Emergency Mode
        </h2>
      </div>

      {!result ? (
        <div className="flex-col gap-6 relative z-10">
          <Card glass className="border-offline/30 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <h3 className="text-lg font-bold mb-4">Current Status</h3>
            <div className="flex-col gap-4">
              <div>
                <label className="text-sm text-muted mb-1 block">Battery Percentage (%)</label>
                <input type="number" defaultValue="8" className="text-2xl font-bold text-offline" />
              </div>
              <div>
                <label className="text-sm text-muted mb-1 block">Estimated Range (km)</label>
                <input type="number" defaultValue="25" className="text-2xl font-bold text-offline" />
              </div>
            </div>
          </Card>

          <Button 
            variant="danger" 
            size="lg" 
            fullWidth 
            onClick={handleSearch}
            disabled={searching}
            className="h-16 text-xl shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          >
            {searching ? 'Finding nearest reliable charger...' : 'Find Rescue Charger'}
          </Button>

          <p className="text-center text-sm text-muted mt-4">
            We will only recommend highly trusted chargers within your range to ensure you don't get stranded.
          </p>
        </div>
      ) : (
        <div className="flex-col gap-4 relative z-10 animate-in fade-in zoom-in duration-300">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-working/20 text-working rounded-full mb-2">
              <Zap size={32} />
            </div>
            <h3 className="text-xl font-bold">Best Option Found</h3>
            <p className="text-muted text-sm">Highly reliable and within your range.</p>
          </div>

          <Card className="border-working/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{result.name}</h3>
              <span className="bg-working/20 text-working px-2 py-1 rounded text-xs font-bold">Recommended</span>
            </div>
            <div className="text-sm text-muted mb-4">{result.distance} away • {result.speed}</div>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-surface p-2 rounded text-center border border-working/20">
                <div className="text-xs text-muted">Availability</div>
                <div className="font-bold text-working">{result.slots.available} Slots Open</div>
              </div>
              <div className="bg-surface p-2 rounded text-center border border-blue-500/20">
                <div className="text-xs text-muted">Reliability</div>
                <div className="font-bold text-blue-400">{result.reliabilityScore}% Trusted</div>
              </div>
            </div>

            <Button fullWidth onClick={() => navigate(`/charger/${result.id}`)} className="flex items-center justify-center gap-2">
              <Navigation size={18} /> View & Navigate
            </Button>
          </Card>

          <button className="text-muted text-sm underline text-center mt-4" onClick={() => setResult(null)}>
            Search again
          </button>
        </div>
      )}
    </div>
  );
};
