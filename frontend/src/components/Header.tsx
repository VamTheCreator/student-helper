import React from 'react';
import { useApp } from '../context/AppContext';
import { GraduationCap, Search, User, LogOut } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const { user, logout } = useApp();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => onNavigate('dashboard')} className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-blue-500" />
            <span className="text-xl">StudyFlow</span>
          </button>
          
          <nav className="flex gap-6">
            <button onClick={() => onNavigate('dashboard')} className="text-gray-700 hover:text-blue-500">
              Dashboard
            </button>
            <button onClick={() => onNavigate('add-task')} className="text-gray-700 hover:text-blue-500">
              Add Task
            </button>
            <button onClick={() => onNavigate('calendar')} className="text-gray-700 hover:text-blue-500">
              Calendar
            </button>
            <button onClick={() => onNavigate('weekly-plan')} className="text-gray-700 hover:text-blue-500">
              Weekly Plan
            </button>
            <button onClick={() => onNavigate('settings')} className="text-gray-700 hover:text-blue-500">
              Settings
            </button>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="text-sm">
              <div>{user?.name}</div>
            </div>
            <button
              onClick={logout}
              className="ml-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
