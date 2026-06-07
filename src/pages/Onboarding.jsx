import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ChevronRight, Car, Settings2, Battery, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Find reliable EV chargers before you arrive.',
      description: 'Join the community-driven EV charging network.',
      icon: <Zap size={64} className="text-primary" />,
      content: null,
    },
    {
      title: 'What do you drive?',
      description: 'Help us find the right chargers for your vehicle.',
      icon: <Car size={48} className="text-primary mb-4" />,
      content: (
        <div className="flex-col gap-4 mt-6">
          <select className="bg-surface border-border text-white p-3 rounded-lg w-full mb-4">
            <option value="">Select Brand</option>
            <option value="tesla">Tesla</option>
            <option value="tata">Tata Motors</option>
            <option value="mg">MG</option>
            <option value="hyundai">Hyundai</option>
          </select>
          <input type="text" placeholder="Model (e.g. Nexon EV)" className="bg-surface border-border text-white p-3 rounded-lg w-full" />
        </div>
      )
    },
    {
      title: 'Connector Type',
      description: 'Which connector does your car use?',
      icon: <Settings2 size={48} className="text-primary mb-4" />,
      content: (
        <div className="flex gap-2 flex-wrap mt-6 justify-center">
          {['CCS2', 'Type 2', 'CHAdeMO', 'NACS'].map(connector => (
            <div key={connector} className="glass-panel p-4 cursor-pointer hover:border-primary border border-transparent w-full text-center">
              {connector}
            </div>
          ))}
        </div>
      )
    },
    {
      title: 'Vehicle Range',
      description: 'What is your approximate full charge range?',
      icon: <Battery size={48} className="text-primary mb-4" />,
      content: (
        <div className="mt-6 flex-col items-center">
          <input type="range" min="100" max="600" step="10" className="w-full accent-primary" defaultValue="300" />
          <div className="text-2xl font-bold mt-4 text-primary">300 km</div>
        </div>
      )
    }
  ];

  const currentStep = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="w-full max-w-sm flex-col flex-center text-center z-10">
        {step === 0 ? (
          <div className="mb-12 animate-pulse">{currentStep.icon}</div>
        ) : (
          <div>{currentStep.icon}</div>
        )}
        
        <h2 className="text-3xl font-bold mb-4">{currentStep.title}</h2>
        <p className="text-muted text-lg mb-8">{currentStep.description}</p>
        
        <div className="w-full w-full">
          {currentStep.content}
        </div>

        <div className="mt-12 w-full">
          <Button fullWidth size="lg" onClick={handleNext}>
            {step === 0 ? 'Get Started' : (step === steps.length - 1 ? 'Go to Map' : 'Continue')}
            <ChevronRight size={20} />
          </Button>
        </div>
        
        {step > 0 && (
          <div className="flex gap-2 mt-8">
            {steps.slice(1).map((_, idx) => (
              <div key={idx} className={`w-2 h-2 rounded-full ${idx === step - 1 ? 'bg-primary' : 'bg-surface-hover'}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
