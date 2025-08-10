// src/pages/daily-tasks-missions/components/TaskCompletionModal.jsx
import React from 'react';

const TaskCompletionModal = ({ open = false, onClose = () => {}, task = null }) => {
  if (!open || !task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Tebrikler!</h3>
            <p className="text-sm text-muted-foreground mt-1">“{task.title}” görevini tamamladınız.</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">Kapat</button>
        </div>

        <div className="mt-4">
          <div className="text-sm text-muted-foreground">Kazanılan Ödül</div>
          <div className="text-2xl font-bold mt-1">{task.reward} MARIS</div>
        </div>

        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded bg-primary text-white">Tamam</button>
        </div>
      </div>
    </div>
  );
};

export default TaskCompletionModal;
