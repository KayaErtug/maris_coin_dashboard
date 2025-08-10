// src/pages/daily-tasks-missions/components/ProgressHeader.jsx
import React from 'react';

const ProgressHeader = ({ totalCompleted = 0, totalTasks = 0, totalEarned = 0 }) => {
  const pct = totalTasks === 0 ? 0 : Math.round((totalCompleted / totalTasks) * 100);
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Günlük İlerleme</h3>
          <p className="text-sm text-muted-foreground">Tamamlanan: {totalCompleted} / {totalTasks}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Toplam Kazanç</div>
          <div className="text-xl font-bold">{totalEarned} MARIS</div>
        </div>
      </div>

      <div className="mt-3 h-2 bg-gray-100 rounded overflow-hidden">
        <div style={{ width: `${pct}%` }} className="h-full bg-gradient-to-r from-primary to-secondary"></div>
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{pct}% tamamlandı</div>
    </div>
  );
};

export default ProgressHeader;
