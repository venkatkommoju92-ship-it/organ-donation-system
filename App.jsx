import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { StatCard } from './components/StatCard';
import { DonorForm } from './components/DonorForm';
import { MatchTable } from './components/MatchTable';
import { calculateMatchScore } from './utils/matching';
import { Activity, Users, HeartHandshake } from 'lucide-react';

const initialRecipients = [
  { id: 'RC-1', name: 'Sarah Collins', bloodGroup: 'O-', region: 'North-West', urgency: 8 },
  { id: 'RC-2', name: 'Michael Wu', bloodGroup: 'A+', region: 'Central', urgency: 5 },
  { id: 'RC-3', name: 'Elena Belova', bloodGroup: 'AB+', region: 'South-East', urgency: 9 }
];

function App() {
  const [view, setView] = useState('hospital');
  const [donors, setDonors] = useState([]);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Calculate matches whenever donors change
    const newMatches = [];
    donors.forEach(donor => {
      initialRecipients.forEach(recipient => {
        const score = calculateMatchScore(donor, recipient);
        if (score > 60) {
          newMatches.push({ donor, recipient, score });
        }
      });
    });
    // Sort by highest score
    newMatches.sort((a, b) => b.score - a.score);
    setMatches(newMatches);
  }, [donors]);

  const handleRegisterDonor = (donor) => {
    setDonors([...donors, donor]);
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Navigation view={view} setView={setView} />

      <main className="flex-1 ml-64 p-8">
        {view === 'donor' ? (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-primary-navy mb-4">Patient/Hospital Portal</h1>
            <p className="text-slate-600 mb-8 max-w-2xl text-lg">
              Life-Saving Organ Donation: Connecting Hearts, Saving Lives. Your decision today is a miracle tomorrow.
            </p>
            <DonorForm onRegister={handleRegisterDonor} />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-primary-navy mb-2 tracking-tight">Organ Matching Command Center</h1>
            <p className="text-slate-500 mb-8 text-lg">Real-time bio-ethical alignment and compatibility matrix. Access verified donor pools across regional networks.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard title="Total Registered Donors" value={(14208 + donors.length).toLocaleString()} subtitle="+12% from last month" icon={Users} isPositive={true} />
              <StatCard title="Pending Recipients" value={(3124).toLocaleString()} subtitle="42 high-priority alerts" icon={Activity} isPositive={false} extraClass="border-l-4 border-l-red-500" />
              <StatCard title="Successful Matches" value={892 + matches.length} subtitle="Year-to-date achievement" icon={HeartHandshake} isPositive={true} />
            </div>

            <MatchTable matches={matches} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
