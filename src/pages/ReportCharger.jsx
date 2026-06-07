import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, AlertTriangle, CheckCircle2, MapPin, Coins, Trash2, BatteryWarning, ShieldAlert, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useMockData } from '../context/MockDataContext';

export const ReportCharger = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { chargers, user, submitVerification } = useMockData();
  
  const charger = chargers.find(c => c.id === id) || chargers[0];
  
  const [reportType, setReportType] = useState(null);
  const [reportLabel, setReportLabel] = useState('');
  const [details, setDetails] = useState('');
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [isMilestoneHit, setIsMilestoneHit] = useState(false);

  const fileInputRef = useRef(null);

  const reportTypes = [
    { id: 'working_fine', label: 'Working Fine', icon: CheckCircle2, color: 'text-working' },
    { id: 'offline', label: 'Charger Offline', icon: AlertTriangle, color: 'text-offline' },
    { id: 'busy', label: 'Charger Busy', icon: BatteryWarning, color: 'text-busy' },
    { id: 'queue', label: 'Long Queue', icon: AlertTriangle, color: 'text-busy' },
    { id: 'slow', label: 'Slow Charging', icon: BatteryWarning, color: 'text-busy' },
    { id: 'payment', label: 'Payment Issue', icon: CreditCard, color: 'text-muted' },
    { id: 'safety', label: 'Safety Concern', icon: ShieldAlert, color: 'text-offline' },
    { id: 'wrong_loc', label: 'Wrong Location', icon: MapPin, color: 'text-muted' },
  ];

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      // Create a fake preview for the MVP
      const url = URL.createObjectURL(e.target.files[0]);
      setPhotoPreview(url);
    }
  };

  const removePhoto = (e) => {
    e.stopPropagation();
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = () => {
    let coins = 5; // Base for status verification
    if (photoPreview) coins += 10; // Photo upload bonus
    if (details.trim().length > 10) coins += 3; // Extra details bonus

    const nextCount = user.verifiedReports + 1;
    const isMilestone = nextCount % 10 === 0;

    setEarnedCoins(coins);
    setIsMilestoneHit(isMilestone);
    
    // Dispatch to context
    submitVerification(charger.id, {
      reportType,
      reportLabel,
      hasPhoto: !!photoPreview,
      hasDetails: details.trim().length > 10,
      earnedCoins: coins
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300">
        <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6 scale-in">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Verification Submitted!</h2>
        <p className="text-muted text-lg mb-6">
          Thanks! Your verification helps EV drivers nearby.
        </p>
        
        {isMilestoneHit && (
          <div className="bg-working/20 border border-working/50 text-working px-4 py-3 rounded-lg mb-6 w-full max-w-[280px]">
            <div className="font-bold mb-1">🎉 Milestone Reached!</div>
            <div className="text-sm">You earned 20 bonus Flash Coins for 10 verifications.</div>
          </div>
        )}

        <Card className="border-primary/50 bg-primary/10 mb-8 inline-block text-left min-w-[280px]">
          <div className="flex items-center gap-3 font-bold text-primary mb-3 pb-3 border-b border-primary/20 text-xl">
            <Coins size={28} /> +{earnedCoins + (isMilestoneHit ? 20 : 0)} Flash Coins
          </div>
          <div className="flex flex-col gap-2 text-sm text-primary/80">
            <div className="flex justify-between"><span>Status Verification</span><span>+5</span></div>
            {photoPreview && <div className="flex justify-between"><span>Photo Upload</span><span>+10</span></div>}
            {details.trim().length > 10 && <div className="flex justify-between"><span>Extra Details</span><span>+3</span></div>}
            {isMilestoneHit && <div className="flex justify-between font-bold text-working"><span>Milestone Bonus</span><span>+20</span></div>}
          </div>
        </Card>
        <Button size="lg" onClick={() => navigate(`/charger/${charger.id}`)} fullWidth>
          Back to Charger
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 pt-6 bg-background min-h-screen flex flex-col">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 bg-surface rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Verify Status</h2>
      </div>

      <p className="text-muted mb-4">What is the current status of <span className="font-bold text-white">{charger.name}</span>?</p>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {reportTypes.map(type => {
          const Icon = type.icon;
          const isSelected = reportType === type.id;
          return (
            <Card 
              key={type.id} 
              onClick={() => { setReportType(type.id); setReportLabel(type.label); }}
              className={`flex-col items-center justify-center text-center p-4 border-2 transition-colors cursor-pointer ${isSelected ? 'border-primary bg-primary/10' : 'border-transparent hover:border-border'}`}
            >
              <Icon size={28} className={`mb-2 ${type.color}`} />
              <div className="font-bold text-sm">{type.label}</div>
            </Card>
          );
        })}
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-3 flex justify-between items-end">
          Photo Verification
          <span className="text-xs text-primary font-normal bg-primary/10 px-2 py-1 rounded">+10 Coins</span>
        </h3>
        
        <input 
          type="file" 
          accept="image/*" 
          capture="environment"
          ref={fileInputRef}
          onChange={handlePhotoChange}
          className="hidden" 
        />
        
        {!photoPreview ? (
          <Card onClick={handlePhotoClick} className="border-dashed border-2 border-border bg-surface/30 flex flex-col items-center justify-center p-8 cursor-pointer hover:border-primary/50 hover:bg-surface transition-colors">
            <Camera size={40} className="text-muted mb-3" />
            <div className="font-bold text-white mb-1">Tap to Upload Photo</div>
            <div className="text-xs text-muted text-center max-w-[200px]">Photo helps increase report trust and earns you extra coins.</div>
          </Card>
        ) : (
          <div className="relative rounded-lg overflow-hidden border border-border h-48 bg-surface">
            <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={removePhoto} className="bg-black/70 backdrop-blur text-white p-2 rounded-full hover:bg-offline transition">
                <Trash2 size={16} />
              </button>
            </div>
            <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur px-2 py-1 rounded text-[10px] text-white flex items-center gap-1">
              <MapPin size={10} /> 37.7749, -122.4194 • {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </div>
          </div>
        )}
      </div>

      <div className="mb-8">
        <h3 className="font-bold mb-3 flex justify-between items-end">
          Additional Details
          <span className="text-xs text-primary font-normal bg-primary/10 px-2 py-1 rounded">+3 Coins</span>
        </h3>
        <textarea 
          placeholder="Any other details the community should know? (e.g., specific broken connector)"
          className="h-24 resize-none bg-surface border border-border p-3 rounded-lg w-full text-white"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
      </div>

      <div className="mt-auto pb-8">
        <Button 
          fullWidth 
          size="lg" 
          disabled={!reportType} 
          onClick={handleSubmit}
          className="h-14 text-lg"
        >
          Submit Verification
        </Button>
      </div>
    </div>
  );
};
