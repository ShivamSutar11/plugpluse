import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { EmergencyMode } from './pages/EmergencyMode';
import { SearchFilters } from './pages/SearchFilters';
import { ChargerDetails } from './pages/ChargerDetails';
import { ReportCharger } from './pages/ReportCharger';
import { Wallet } from './pages/Wallet';
import { Payment } from './pages/Payment';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { Notifications } from './pages/Notifications';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/emergency" element={<EmergencyMode />} />
          <Route path="/search" element={<SearchFilters />} />
          <Route path="/charger/:id" element={<ChargerDetails />} />
          <Route path="/report/:id" element={<ReportCharger />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
