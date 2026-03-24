import React from 'react';

export const MatchTable = ({ matches }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-primary-navy">Active Potential Matches</h3>
          <p className="text-sm text-slate-500">Cross-referenced against national HLA database and logistics timeline.</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4 rounded-tl-lg">Donor ID</th>
              <th className="px-6 py-4">Recipient Match</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Logistics</th>
              <th className="px-6 py-4 rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {matches.map((match, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-bold text-primary-navy block">{match.donor.id}</span>
                  <span className="text-xs text-slate-500">Blood: {match.donor.bloodGroup}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-slate-800 block">{match.recipient.name}</span>
                  <span className="text-xs text-slate-500">{match.recipient.region}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${match.score >= 90 ? 'bg-[#cbf4e9] text-[#0f766e]' : match.score >= 70 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                    • {match.score}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-slate-600 block text-xs">Same Region Match</span>
                </td>
                <td className="px-6 py-4">
                  <button className="bg-primary-navy text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
                    Connect
                  </button>
                </td>
              </tr>
            ))}

            {matches.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                  No active matches above threshold.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
