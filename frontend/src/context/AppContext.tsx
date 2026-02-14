import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  difficulty: number;
  estimatedHours: number;
  notes: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface User {
  name: string;
  email: string;
  timezone: string;
  notificationsEnabled: boolean;
}

interface AppContextType {
  isAuthenticated: boolean;
  user: User | null;
  tasks: Task[];
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  updateUser: (user: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Finish Math Assignment',
    subject: 'Mathematics',
    deadline: '2025-11-28',
    difficulty: 4,
    estimatedHours: 3,
    notes: 'Chapter 5 exercises',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Study for Biology Test',
    subject: 'Biology',
    deadline: '2025-11-30',
    difficulty: 5,
    estimatedHours: 5,
    notes: 'Focus on cell biology',
    status: 'in-progress',
  },
  {
    id: '3',
    title: 'Programming Project',
    subject: 'Computer Science',
    deadline: '2025-12-05',
    difficulty: 5,
    estimatedHours: 8,
    notes: 'Build a web app',
    status: 'pending',
  },
  {
    id: '4',
    title: 'English Essay',
    subject: 'English',
    deadline: '2025-12-02',
    difficulty: 3,
    estimatedHours: 4,
    notes: 'Shakespeare analysis',
    status: 'pending',
  },
  {
    id: '5',
    title: 'Physics Lab Report',
    subject: 'Physics',
    deadline: '2025-11-29',
    difficulty: 4,
    estimatedHours: 2,
    notes: 'Electricity experiment',
    status: 'in-progress',
  },
  {
    id: '6',
    title: 'History Reading',
    subject: 'History',
    deadline: '2025-12-01',
    difficulty: 2,
    estimatedHours: 2,
    notes: 'World War II chapters',
    status: 'pending',
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const login = (email: string, password: string) => {
    // Mock login
    setIsAuthenticated(true);
    setUser({
      name: 'John Student',
      email: email,
      timezone: 'America/New_York',
      notificationsEnabled: true,
    });
  };

  const signup = (name: string, email: string, password: string) => {
    // Mock signup
    setIsAuthenticated(true);
    setUser({
      name: name,
      email: email,
      timezone: 'America/New_York',
      notificationsEnabled: true,
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updatedTask } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateUser = (updatedUser: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updatedUser });
    }
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        tasks,
        login,
        signup,
        logout,
        addTask,
        updateTask,
        deleteTask,
        updateUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
