// src/pages/daily-tasks-missions/components/StreakCounter.jsx
import React from 'react';

const StreakCounter = ({ currentStreak = 0, longestStreak = 0 }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h4 className="font-semibold">Streak (Günlük Devam)</h4>
      <div className="mt-2 flex items-center justify-between">
        <div>
          <div className="text-2xl font-bold">{currentStreak} gün</div>
          <div className="text-sm text-muted-foreground">En uzun: {longestStreak} gün</div>
        </div>
        <div className="px-3 py-1 rounded bg-yellow-100 text-sm font-medium">Günlük ödül var</div>
      </div>
    </div>
  );
};

export default StreakCounter;
