// src/pages/daily-tasks-missions/components/LeaderboardSection.jsx
import React from 'react';

const LeaderboardSection = ({ leaders = [], currentUserId = null }) => {
  const top = [...leaders].sort((a, b) => b.points - a.points).slice(0, 5);

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h4 className="font-semibold">Liderlik Tablosu</h4>
      <ol className="mt-3 space-y-2">
        {top.map((l, idx) => (
          <li key={l.id} className={`flex items-center justify-between ${l.id === currentUserId ? 'bg-primary/10 rounded px-2 py-1' : ''}`}>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${idx === 0 ? 'bg-yellow-400' : 'bg-gray-200'}`}>
                {idx + 1}
              </div>
              <div className="text-sm">{l.name}</div>
            </div>
            <div className="text-sm font-medium">{l.points} pts</div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default LeaderboardSection;
