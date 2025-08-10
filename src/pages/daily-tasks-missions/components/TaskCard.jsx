// src/pages/daily-tasks-missions/components/TaskCard.jsx
import React from 'react';

const TaskCard = ({ task, onComplete }) => {
  return (
    <div className={`p-4 rounded-lg border ${task.completed ? 'bg-gray-50 opacity-90' : 'bg-white'} shadow-sm`}>
      <div className="flex items-start justify-between">
        <div>
          <h4 className={`font-semibold ${task.completed ? 'line-through text-muted-foreground' : ''}`}>{task.title}</h4>
          <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
          <div className="mt-2 text-xs inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700">{task.category}</div>
        </div>

        <div className="text-right">
          <div className="text-sm text-green-600 font-bold">{task.reward} MARIS</div>
          {task.completed ? (
            <div className="text-xs text-gray-500 mt-2">Tamamlandı</div>
          ) : (
            <button
              onClick={onComplete}
              className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
              aria-label={`Tamamla ${task.title}`}
            >
              Tamamla
            </button>
          )}
        </div>
      </div>

      {/* progress bar */}
      <div className="mt-4">
        <div className="h-2 bg-gray-100 rounded overflow-hidden">
          <div style={{ width: `${(task.progress || 0) * 100}%` }} className="h-full bg-primary"></div>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">{Math.round((task.progress || 0) * 100)}% tamamlandı</div>
      </div>
    </div>
  );
};

export default TaskCard;
