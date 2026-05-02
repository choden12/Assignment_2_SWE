export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  category: string;
  createdAt: string;
}

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Complete DSO Assignment',
    description: 'Solve problems 1-10 from chapter 5. Focus on DOCKER concept',
    dueDate: '2026-07-20',
    dueTime: '23:59',
    priority: 'high',
    completed: false,
    category: 'Assignment',
    createdAt: new Date().toISOString(),
  },
  
  {
    id: '2',
    title: 'Group Project Meeting',
    description: 'Discuss final project timeline and divide tasks',
    dueDate: '2026-07-19',
    dueTime: '15:30',
    priority: 'medium',
    completed: true,
    category: 'Meeting',
    createdAt: new Date().toISOString(),
  },
 
  {
    id: '5',
    title: 'Buy Stationery',
    description: 'Notebooks, pens, shirt etc',
    dueDate: '2026-06-18',
    dueTime: '20:00',
    priority: 'low',
    completed: false,
    category: 'Personal',
    createdAt: new Date().toISOString(),
  },
];

export const categories = [
  { id: '1', name: 'All', icon: '📋', color: '#6366f1' },
  { id: '2', name: 'Assignment', icon: '📝', color: '#ef4444' },
  { id: '3', name: 'Exam', icon: '📚', color: '#f59e0b' },
  { id: '4', name: 'Meeting', icon: '👥', color: '#10b981' },
  { id: '5', name: 'Personal', icon: '🎯', color: '#8b5cf6' },
];

export const studyTips = [
  "Take breaks every 1 hour !",
  "Stay hydrated while studying",
  "Review notes before sleeping",
  "Practice active recall",
  "Teach others to learn better",
];