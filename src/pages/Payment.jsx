import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, CheckCircle2, QrCode } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useMockData } from '../context/MockDataContext';

export const Payment = () => {
  const navigate = useNavigate();
  const { user } = useMockData();
  const [step, setStep] = useState('input'); // input, review, success
  const [coinsToUse, setCoinsToUse] = useState(500);

  const billAmount = 500;
  const discount = Math.floor(coinsToUse / 10); // 10 coins = 1 Rupee for simulation
  const finalAmount = billAmount - discount;

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-working/20 text-working rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
        <p className="text-muted mb-8">Session ID: #CHG-8924</p>
        
        <Card className="w-full max-w-sm mb-8 bg-surface">
          <div className="flex justify-between mb-2">
            <span className="text-muted">Total Paid</span>
            <span className="font-bold">₹{finalAmount}</span>
          </div>
          <div className="flex justify-between text-primary mb-2">
            <span>Coins Redeemed</span>
            <span>-{coinsToUse}</span>
          </div>
          <div className="border-t border-border mt-2 pt-2 flex justify-between font-bold text-working">
            <span>Energy Delivered</span>
            <span>28.5 kWh</span>
          </div>
        </Card>

        <Button size="lg" fullWidth onClick={() => navigate('/home')}>
          Return to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 pt-6 bg-background min-h-screen">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 bg-surface rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Pay Charging Bill</h2>
      </div>

      {step === 'input' && (
        <div className="flex-col gap-6">
          <Card className="flex flex-col items-center justify-center py-10 border-dashed border-2 hover:border-primary/50 cursor-pointer transition-colors">
            <QrCode size={48} className="text-primary mb-4" />
            <h3 className="font-bold mb-1">Scan Charger QR</h3>
            <p className="text-sm text-muted">or tap to enter Session ID manually</p>
          </Card>
          
          <Button fullWidth size="lg" onClick={() => setStep('review')}>
            Simulate Scan Success
          </Button>
        </div>
      )}

      {step === 'review' && (
        <div className="flex-col gap-6 animate-in fade-in zoom-in duration-300">
          <Card>
            <h3 className="font-bold border-b border-border pb-3 mb-3">GreenCharge Hub - Downtown</h3>
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted">Energy Consumed</span>
              <span className="font-bold">28.5 kWh</span>
            </div>
            <div className="flex justify-between mb-2 text-sm">
              <span className="text-muted">Duration</span>
              <span className="font-bold">42 mins</span>
            </div>
            <div className="flex justify-between text-lg font-bold mt-4 pt-3 border-t border-border">
              <span>Total Bill</span>
              <span>₹{billAmount}</span>
            </div>
          </Card>

          <Card glass className="border-primary/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-bold text-primary">
                <Zap size={20} /> Use Flash Coins
              </div>
              <div className="text-sm">Balance: <span className="font-bold">{user.flashCoins}</span></div>
            </div>
            
            <input 
              type="range" 
              min="0" 
              max={Math.min(user.flashCoins, billAmount * 10)} 
              step="10" 
              value={coinsToUse}
              onChange={(e) => setCoinsToUse(parseInt(e.target.value))}
              className="w-full accent-primary mb-2" 
            />
            
            <div className="flex justify-between text-sm">
              <span className="text-muted">Applying {coinsToUse} Coins</span>
              <span className="font-bold text-primary">-₹{discount} Discount</span>
            </div>
          </Card>

          <Card className="bg-surface/50">
            <div className="flex justify-between items-center">
              <span className="text-lg">Final Amount</span>
              <span className="text-3xl font-bold text-white">₹{finalAmount}</span>
            </div>
          </Card>

          <Button fullWidth size="lg" className="h-14 mt-4" onClick={() => setStep('success')}>
            Pay ₹{finalAmount} via UPI
          </Button>
          
          <p className="text-center text-xs text-muted">
            * This is a simulated MVP payment flow.
          </p>
        </div>
      )}
    </div>
  );
};
