import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, Zap, Info } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useMockData } from '../context/MockDataContext';

export const Wallet = () => {
  const navigate = useNavigate();
  const { user, transactions } = useMockData();
  
  const verifications = user.verifiedReports;
  const progress = verifications % 10;
  const needed = 10 - progress;

  return (
    <div className="p-4 flex-col gap-6">
      <div className="text-center mt-4 mb-2">
        <h2 className="text-muted text-sm font-bold tracking-widest uppercase">Flash Coins Balance</h2>
        <div className="text-5xl font-bold text-gradient mt-2 flex items-center justify-center gap-2">
          <Zap size={40} className="text-primary" />
          {user.flashCoins}
        </div>
      </div>

      <Card glass className="bg-primary-dim border-primary/30">
        <div className="flex gap-4">
          <div className="flex-1 text-center border-r border-primary/20">
            <div className="text-xs text-muted mb-1">Lifetime Earned</div>
            <div className="font-bold text-primary">1,850</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-xs text-muted mb-1">Redeemed</div>
            <div className="font-bold text-white">600</div>
          </div>
        </div>
      </Card>

      <Card className="border-primary/30 bg-primary/5">
        <div className="flex justify-between text-sm mb-2 font-bold">
          <span>Verification Milestone</span>
          <span className="text-primary">{progress}/10</span>
        </div>
        <div className="w-full bg-surface-hover rounded-full h-2 mb-2 overflow-hidden">
          <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${progress * 10}%` }}></div>
        </div>
        <div className="text-xs text-muted text-center mt-1">
          {needed} more {needed === 1 ? 'verification' : 'verifications'} to earn +20 Flash Coins
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Button className="flex-1 h-14" onClick={() => navigate('/payment')}>
          Pay Charging Bill
        </Button>
      </div>

      <div className="bg-surface/50 border border-border rounded-lg p-3 flex gap-3 items-start mt-2">
        <Info size={20} className="text-blue-400 shrink-0 mt-0.5" />
        <p className="text-xs text-muted leading-relaxed">
          Flash Coins redemption is simulated in this MVP. Real charging payments require integration with charging networks and payment providers.
        </p>
      </div>

      <div>
        <h3 className="font-bold mb-4 text-lg">Recent Transactions</h3>
        <div className="flex-col gap-3">
          {transactions.map(tx => (
            <Card key={tx.id} className="flex items-center justify-between p-3 border-transparent hover:border-border">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex-center ${tx.type === 'earn' ? 'bg-primary/20 text-primary' : 'bg-surface-hover text-white'}`}>
                  {tx.type === 'earn' ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                  <div className="font-bold">{tx.title}</div>
                  <div className="text-xs text-muted">{tx.date}</div>
                </div>
              </div>
              <div className={`font-bold ${tx.type === 'earn' ? 'text-primary' : 'text-white'}`}>
                {tx.amount}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
