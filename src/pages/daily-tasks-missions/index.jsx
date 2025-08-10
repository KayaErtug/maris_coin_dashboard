// src/pages/daily-tasks-missions/index.jsx
import React, { useEffect, useMemo, useState } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import DesktopSidebarNavigation from '../../components/ui/DesktopSidebarNavigation';
import MobileTabNavigation from '../../components/ui/MobileTabNavigation';

import ProgressHeader from './components/ProgressHeader';
import CategoryFilter from './components/CategoryFilter';
import TaskCard from './components/TaskCard';
import StreakCounter from './components/StreakCounter';
import LeaderboardSection from './components/LeaderboardSection';
import TaskCompletionModal from './components/TaskCompletionModal';

const STORAGE_KEYS = {
  TASKS: 'dtm_tasks_v1',
  LEADERS: 'dtm_leaders_v1',
  STREAK: 'dtm_streak_v1'
};

const initialTasks = [
  { id: 1, title: 'Twitter’da paylaşım yap', description: 'Maris Coin hakkında bir tweet at', category: 'Sosyal', progress: 0, reward: 10, completed: false, completedAt: null },
  { id: 2, title: 'Arkadaş davet et', description: 'Referans linkin ile bir arkadaşını davet et', category: 'Referral', progress: 0, reward: 50, completed: false, completedAt: null },
  { id: 3, title: 'Günlük giriş yap', description: 'Bugün uygulamaya giriş yap', category: 'Genel', progress: 1, reward: 5, completed: true, completedAt: new Date().toISOString() },
  { id: 4, title: 'Discord’da aktif ol', description: 'Resmi Discord kanalında 15 dakika aktif ol', category: 'Topluluk', progress: 0.2, reward: 15, completed: false, completedAt: null }
];

const defaultLeaders = [
  { id: 'u1', name: 'Ahmet', points: 500 },
  { id: 'u2', name: 'Ayşe', points: 450 },
  { id: 'u3', name: 'Mehmet', points: 420 }
];

const currentUser = { id: 'you', name: 'Haldun Aydogdu' };

function todayStr(date = new Date()) {
  return new Date(date).toISOString().slice(0, 10);
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayStr(d);
}

export default function DailyTasksMissions() {
  // layout
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // tasks state (load from storage or initial)
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
      return raw ? JSON.parse(raw) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  // leaders (leaderboard)
  const [leaders, setLeaders] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LEADERS);
      const base = raw ? JSON.parse(raw) : defaultLeaders;
      // ensure current user exists
      if (!base.find(l => l.id === currentUser.id)) base.unshift({ id: currentUser.id, name: currentUser.name, points: 0 });
      return base;
    } catch {
      return [{ id: currentUser.id, name: currentUser.name, points: 0 }, ...defaultLeaders];
    }
  });

  // streak info
  const [streak, setStreak] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STREAK);
      return raw ? JSON.parse(raw) : { currentStreak: 0, longestStreak: 0, lastActiveDate: null };
    } catch {
      return { currentStreak: 0, longestStreak: 0, lastActiveDate: null };
    }
  });

  // UI state
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // persist tasks
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  // persist leaders
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEADERS, JSON.stringify(leaders));
  }, [leaders]);

  // persist streak
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streak));
  }, [streak]);

  const categories = useMemo(() => {
    const cats = new Set(['Tümü']);
    tasks.forEach(t => cats.add(t.category));
    return Array.from(cats);
  }, [tasks]);

  const totalEarned = useMemo(() => tasks.filter(t => t.completed).reduce((s, t) => s + (t.reward || 0), 0), [tasks]);

  const filteredTasks = useMemo(() => {
    if (activeCategory === 'Tümü') return tasks;
    return tasks.filter(t => t.category === activeCategory);
  }, [tasks, activeCategory]);

  // helper to update streak when a task is completed (only increments once per day)
  function updateStreakOnCompletion() {
    const last = streak.lastActiveDate;
    const today = todayStr();
    if (last === today) {
      // already counted today
      return;
    }

    if (last === yesterdayStr()) {
      // extend streak
      const newStreak = { ...streak, currentStreak: streak.currentStreak + 1, lastActiveDate: today };
      if (newStreak.currentStreak > newStreak.longestStreak) newStreak.longestStreak = newStreak.currentStreak;
      setStreak(newStreak);
    } else {
      // reset to 1
      const newStreak = { ...streak, currentStreak: 1, lastActiveDate: today };
      if (1 > newStreak.longestStreak) newStreak.longestStreak = 1;
      setStreak(newStreak);
    }
  }

  // handle completing a task
  const handleCompleteTask = (taskId) => {
    setTasks(prev => {
      const found = prev.find(t => t.id === taskId);
      if (!found || found.completed) return prev; // nothing to do

      // mark completed
      const next = prev.map(t => t.id === taskId ? { ...t, completed: true, progress: 1, completedAt: new Date().toISOString() } : t);

      // open modal and update selected
      const completedTask = next.find(t => t.id === taskId);
      setSelectedTask(completedTask);
      setModalOpen(true);

      // update leaderboard points for current user
      setLeaders(prevLeaders => {
        const copy = prevLeaders.map(l => {
          if (l.id === currentUser.id) return { ...l, points: l.points + (completedTask.reward || 0) };
          return l;
        });
        // if currentUser not present, add
        if (!copy.find(l => l.id === currentUser.id)) {
          copy.unshift({ id: currentUser.id, name: currentUser.name, points: completedTask.reward || 0 });
        }
        // sort descending
        copy.sort((a, b) => b.points - a.points);
        return copy;
      });

      // update streak (only once per day)
      updateStreakOnCompletion();

      return next;
    });
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavigationHeader user={currentUser} />
      <div className="flex flex-1">
        <DesktopSidebarNavigation isCollapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <main className={`flex-1 pt-16 pb-20 lg:pb-6 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'} px-4 sm:px-6 lg:px-8`}>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Günlük Görevler & Ödüller</h1>
                <p className="text-muted-foreground">Günlük görevlerini tamamla, streak kazan ve ödülleri topla.</p>
              </div>
            </div>

            <ProgressHeader totalCompleted={tasks.filter(t => t.completed).length} totalTasks={tasks.length} totalEarned={totalEarned} />

            <CategoryFilter categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTasks.map(task => (
                <TaskCard key={task.id} task={task} onComplete={() => handleCompleteTask(task.id)} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="col-span-2">
                {/* Completed tasks summary */}
                <div className="bg-card p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Tamamlanan Görevler</h3>
                  <ul className="list-disc pl-5 text-sm text-muted-foreground">
                    {tasks.filter(t => t.completed).length === 0 && <li>Henüz tamamlanan görev yok.</li>}
                    {tasks.filter(t => t.completed).map(t => (
                      <li key={t.id}>{t.title} (+{t.reward} MARIS) — {new Date(t.completedAt).toLocaleDateString()}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-span-1 space-y-4">
                <StreakCounter currentStreak={streak.currentStreak} longestStreak={streak.longestStreak} />
                <LeaderboardSection leaders={leaders} currentUserId={currentUser.id} />
              </div>
            </div>
          </div>
        </main>
        <MobileTabNavigation />
      </div>

      <TaskCompletionModal open={modalOpen} onClose={closeModal} task={selectedTask} />
    </div>
  );
}
