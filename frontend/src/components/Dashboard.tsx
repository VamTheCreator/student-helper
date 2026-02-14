import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, CheckCircle2, Clock, Edit2, Trash2, AlertCircle } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { tasks, updateTask, deleteTask } = useApp();

  // Calculate stats
  const today = new Date();
  const upcomingDeadlines = tasks.filter(task => {
    const deadline = new Date(task.deadline);
    const daysUntil = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntil <= 7 && daysUntil >= 0;
  }).length;

  const totalTasks = tasks.filter(task => task.status !== 'completed').length;
  const weeklyHours = tasks.reduce((sum, task) => {
    if (task.status !== 'completed') {
      return sum + task.estimatedHours;
    }
    return sum;
  }, 0);

  // Get today's suggestions (high priority tasks)
  const suggestions = tasks
    .filter(task => task.status !== 'completed')
    .sort((a, b) => {
      const daysA = Math.ceil((new Date(a.deadline).getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      const daysB = Math.ceil((new Date(b.deadline).getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysA - daysB || b.difficulty - a.difficulty;
    })
    .slice(0, 3);

  const getDaysLeft = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const daysUntil = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntil;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      default: return 'Pending';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl mb-6">Dashboard</h1>
      
      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-6 h-6 text-red-500" />
            <span className="text-gray-600">Upcoming Deadlines</span>
          </div>
          <div className="text-3xl">{upcomingDeadlines}</div>
          <div className="text-sm text-gray-500 mt-1">Next 7 days</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
            <span className="text-gray-600">Total Tasks</span>
          </div>
          <div className="text-3xl">{totalTasks}</div>
          <div className="text-sm text-gray-500 mt-1">Active tasks</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6 text-yellow-500" />
            <span className="text-gray-600">Weekly Hours Planned</span>
          </div>
          <div className="text-3xl">{weeklyHours}h</div>
          <div className="text-sm text-gray-500 mt-1">Study time needed</div>
        </div>
      </div>
      
      {/* Today's Suggestions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
        <h2 className="text-xl mb-4">Today's Suggestions</h2>
        <div className="space-y-3">
          {suggestions.map((task) => {
            const daysLeft = getDaysLeft(task.deadline);
            const urgency = daysLeft <= 2 ? 'high' : daysLeft <= 5 ? 'medium' : 'low';
            
            return (
              <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <AlertCircle className={`w-5 h-5 ${urgency === 'high' ? 'text-red-500' : urgency === 'medium' ? 'text-yellow-500' : 'text-blue-500'}`} />
                <div className="flex-1">
                  <div>{task.title} <span className="text-sm text-gray-500">({urgency} urgency)</span></div>
                  <div className="text-sm text-gray-500">Study {task.estimatedHours} hour{task.estimatedHours > 1 ? 's' : ''} for {task.subject}</div>
                </div>
                <div className="text-sm text-gray-500">{daysLeft} day{daysLeft !== 1 ? 's' : ''} left</div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Tasks Grid */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">All Tasks</h2>
          <button
            onClick={() => onNavigate('add-task')}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Add New Task
          </button>
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          {tasks.map((task) => {
            const daysLeft = getDaysLeft(task.deadline);
            
            return (
              <div key={task.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg">{task.title}</h3>
                  <div className="flex gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Subject:</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">{task.subject}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Deadline:</span>
                    <span>{new Date(task.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Days left:</span>
                    <span className={daysLeft <= 2 ? 'text-red-500' : daysLeft <= 5 ? 'text-yellow-600' : 'text-green-600'}>
                      {daysLeft} day{daysLeft !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Difficulty:</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${i < task.difficulty ? 'bg-yellow-400' : 'bg-gray-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    const newStatus = task.status === 'pending' ? 'in-progress' : task.status === 'in-progress' ? 'completed' : 'pending';
                    updateTask(task.id, { status: newStatus });
                  }}
                  className={`w-full py-2 rounded-lg text-sm ${getStatusColor(task.status)}`}
                >
                  {getStatusLabel(task.status)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
