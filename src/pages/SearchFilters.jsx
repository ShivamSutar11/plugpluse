import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const SearchFilters = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 pt-6 bg-background min-h-screen">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 bg-surface rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Filter size={20} /> Advanced Filters
        </h2>
      </div>

      <div className="flex-col gap-6">
        {/* Quick Filters */}
        <div>
          <h3 className="font-bold mb-3 text-sm text-muted uppercase tracking-wider">Quick Filters</h3>
          <div className="flex flex-col gap-3">
            <label className="flex items-center justify-between bg-surface p-3 rounded-lg border border-border cursor-pointer">
              <span className="font-medium text-working flex items-center gap-2"><Zap size={16}/> Available Now</span>
              <input type="checkbox" className="w-5 h-5 accent-primary" defaultChecked />
            </label>
            <label className="flex items-center justify-between bg-surface p-3 rounded-lg border border-border cursor-pointer">
              <span className="font-medium text-blue-400">High Reliability (&gt;90%)</span>
              <input type="checkbox" className="w-5 h-5 accent-primary" defaultChecked />
            </label>
            <label className="flex items-center justify-between bg-surface p-3 rounded-lg border border-border cursor-pointer">
              <span className="font-medium">Fast Chargers (&gt;50kW)</span>
              <input type="checkbox" className="w-5 h-5 accent-primary" />
            </label>
          </div>
        </div>

        {/* Distance Filter */}
        <div>
          <h3 className="font-bold mb-3 text-sm text-muted uppercase tracking-wider">Maximum Distance</h3>
          <div className="bg-surface p-4 rounded-lg border border-border">
            <input type="range" min="1" max="50" defaultValue="10" className="w-full accent-primary" />
            <div className="flex justify-between text-xs text-muted mt-2">
              <span>1 km</span>
              <span className="font-bold text-white text-sm">10 km</span>
              <span>50 km</span>
            </div>
          </div>
        </div>

        {/* Connector Types */}
        <div>
          <h3 className="font-bold mb-3 text-sm text-muted uppercase tracking-wider">Connector Type</h3>
          <div className="flex flex-wrap gap-2">
            {['CCS2', 'Type 2', 'CHAdeMO', 'NACS'].map((type, i) => (
              <div key={type} className={`px-4 py-2 rounded-full border text-sm cursor-pointer transition-colors ${i === 0 ? 'bg-primary-dim border-primary text-primary' : 'border-border text-muted hover:border-primary/50'}`}>
                {type}
              </div>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <h3 className="font-bold mb-3 text-sm text-muted uppercase tracking-wider">Sort By</h3>
          <select className="bg-surface border border-border p-3 rounded-lg w-full text-white">
            <option>Highest Confidence Score</option>
            <option>Distance (Nearest First)</option>
            <option>Lowest Price</option>
            <option>Highest Safety Rating</option>
          </select>
        </div>

      </div>
      
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm p-4 bg-background border-t border-border/50">
        <Button fullWidth size="lg" onClick={() => navigate(-1)}>
          Apply 12 Results
        </Button>
      </div>
      {/* Pad bottom so scroll reaches end before fixed button */}
      <div className="h-24"></div>
    </div>
  );
};
