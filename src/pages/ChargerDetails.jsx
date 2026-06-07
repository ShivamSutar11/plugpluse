import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Shield, MapPin, Navigation, Zap, AlertCircle, Camera, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useMockData } from '../context/MockDataContext';

export const ChargerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { chargers, verificationHistories } = useMockData();
  
  const charger = chargers.find(c => c.id === id) || chargers[0];
  const history = verificationHistories[charger.id] || [];
  
  const [queueStatus, setQueueStatus] = useState(null);
  
  const isUnverified = charger.reviews === 0;

  const getStatusColor = (status) => {
    switch (status) {
      case 'working': return 'working';
      case 'busy': return 'busy';
      case 'offline': return 'offline';
      default: return 'muted';
    }
  };

  return (
    <div className="pb-24 bg-background min-h-screen">
      {/* Header Image / Map Placeholder */}
      <div className="h-48 bg-surface relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 z-20 p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/70 transition"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <Badge variant={isUnverified ? 'default' : getStatusColor(charger.status)} className={`backdrop-blur px-3 py-1 text-sm ${isUnverified ? 'text-muted' : ''}`}>
            {isUnverified ? 'UNKNOWN' : charger.status.toUpperCase()}
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4 z-20">
          <h1 className="text-2xl font-bold">{charger.name}</h1>
          <p className="text-muted flex items-center text-sm mt-1">
            <MapPin size={14} className="mr-1" /> {charger.distance} • {charger.network}
          </p>
        </div>
      </div>

      <div className="px-4 flex-col gap-6 mt-4">
        {/* Verification Highlight */}
        <Card className="border-primary/50 bg-primary/5 flex-col gap-3">
          {isUnverified ? (
            <div className="text-center text-muted mb-2 italic">
              No community verification yet. Be the first to verify.
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center text-primary font-bold text-lg">
                <Shield size={20} className="mr-2" />
                {charger.confidenceScore}% Trust Score
              </div>
              <div className="text-xs text-muted text-right">
                <span className="text-white font-bold">Community Verified</span><br/>
                Verified by {charger.reviews} users<br/>
                Last seen: {charger.lastVerified}
              </div>
            </div>
          )}
          <Button fullWidth onClick={() => navigate(`/report/${charger.id}`)}>
            Verify Status
          </Button>
        </Card>

        {/* Core Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="text-center p-3 border-transparent">
            <div className="text-muted text-xs mb-1">Available</div>
            <div className="font-bold text-lg">{charger.slots.available}/{charger.slots.total}</div>
          </Card>
          <Card className="text-center p-3 border-transparent">
            <div className="text-muted text-xs mb-1">Speed</div>
            <div className="font-bold text-lg text-primary">{charger.speed}</div>
          </Card>
          <Card className="text-center p-3 border-transparent">
            <div className="text-muted text-xs mb-1">Price</div>
            <div className="font-bold text-sm mt-1">{charger.price}</div>
          </Card>
        </div>

        {/* Verification History */}
        <div>
          <h3 className="font-bold mb-3 text-lg flex items-center gap-2">
            <CheckCircle2 className="text-blue-400" size={20} /> Recent Verifications
          </h3>
          <div className="flex-col gap-2">
            {history.length > 0 ? history.map(item => (
              <div key={item.id} className="bg-surface p-3 rounded-lg border border-border flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-hover flex-center shrink-0 text-muted font-bold text-xs">
                  {item.user.charAt(0)}
                </div>
                <div>
                  <div className="text-sm">
                    <span className="font-bold text-white">{item.user}</span>{' '}
                    <span className="text-muted">{item.text}</span>
                  </div>
                  <div className="text-xs text-muted/60 mt-1">{item.time}</div>
                </div>
              </div>
            )) : (
              <div className="text-sm text-muted italic bg-surface p-3 rounded-lg text-center">No recent verifications. Be the first!</div>
            )}
          </div>
        </div>

        {/* Community Soft Queue */}
        <div>
          <h3 className="font-bold mb-3 text-lg flex items-center gap-2">
            <Clock className="text-primary" /> Community Queue
          </h3>
          <Card glass>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-border">
              <div>
                <div className="text-2xl font-bold">{charger.queue.count} <span className="text-sm font-normal text-muted">cars waiting</span></div>
                <div className="text-sm text-primary">~{charger.queue.waitTimeMin} mins wait</div>
              </div>
              <div className="text-right text-xs text-muted">
                Community-reported<br/>Real-time data
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant={queueStatus === 'heading' ? 'primary' : 'secondary'}
                onClick={() => setQueueStatus('heading')}
                className="text-xs"
              >
                <Navigation size={14} /> Heading There
              </Button>
              <Button 
                variant={queueStatus === 'waiting' ? 'primary' : 'secondary'}
                onClick={() => setQueueStatus('waiting')}
                className="text-xs"
              >
                <Clock size={14} /> I'm Waiting
              </Button>
              <Button 
                variant={queueStatus === 'charging' ? 'primary' : 'secondary'}
                onClick={() => setQueueStatus('charging')}
                className="text-xs"
              >
                <Zap size={14} /> Charging Now
              </Button>
              <Button 
                variant={queueStatus === 'leaving' ? 'primary' : 'secondary'}
                onClick={() => setQueueStatus('leaving')}
                className="text-xs"
              >
                <CheckCircle2 size={14} /> Leaving Soon
              </Button>
            </div>
          </Card>
        </div>

        {/* Details & Amenities */}
        <div>
          <h3 className="font-bold mb-3 text-lg">Details</h3>
          <Card>
            <div className="mb-4">
              <div className="text-sm text-muted mb-2">Connectors</div>
              <div className="flex gap-2 flex-wrap">
                {charger.connectorTypes.map(type => (
                  <Badge key={type}>{type}</Badge>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted mb-2">Amenities</div>
              <div className="flex gap-2 flex-wrap text-sm">
                {charger.amenities.map(amenity => (
                  <span key={amenity} className="text-white border border-border px-2 py-1 rounded">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Fixed Navigate Button */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm p-4 bg-background border-t border-border/50 z-30">
          <Button fullWidth size="lg">
            <Navigation size={20} className="mr-2" /> Navigate
          </Button>
        </div>
      </div>
    </div>
  );
};
