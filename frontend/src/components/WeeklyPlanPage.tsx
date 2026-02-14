import React from 'react';
import { useApp } from '../context/AppContext';

export function WeeklyPlanPage() {
  const { tasks } = useApp();

  const getDayOfWeek = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  };

  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay()); // Start on Sunday

  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    weekDays.push(day);
  }

  const getTasksForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter(task => task.deadline === dateStr && task.status !== 'completed');
  };

  const weekTasks = tasks.filter(task => {
    const taskDate = new Date(task.deadline);
    return taskDate >= weekDays[0] && taskDate <= weekDays[6] && task.status !== 'completed';
  });

  const totalHours = weekTasks.reduce((sum, task) => sum + task.estimatedHours, 0);

  const subjectDistribution = weekTasks.reduce((acc, task) => {
    acc[task.subject] = (acc[task.subject] || 0) + task.estimatedHours;
    return acc;
  }, {} as Record<string, number>);

  const mostUrgentSubject = Object.entries(subjectDistribution)
    .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl mb-6">Weekly Study Plan</h1>
        
        <div className="grid grid-cols-3 gap-6">
          {/* Left Side - Week Summary */}
          <div className="col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl mb-4">Week Summary</h2>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Hours Needed</div>
                  <div className="text-3xl text-blue-500">{totalHours}h</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Most Urgent Subject</div>
                  <div className="text-xl">{mostUrgentSubject?.[0] || 'None'}</div>
                  {mostUrgentSubject && (
                    <div className="text-sm text-gray-500">{mostUrgentSubject[1]}h this week</div>
                  )}
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Tasks</div>
                  <div className="text-xl">{weekTasks.length}</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl mb-4">Task Distribution</h2>
              <div className="space-y-3">
                {Object.entries(subjectDistribution)
                  .sort((a, b) => b[1] - a[1])
                  .map(([subject, hours]) => (
                    <div key={subject}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{subject}</span>
                        <span>{hours}h</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${(hours / totalHours) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          
          {/* Right Side - Weekly Schedule Table */}
          <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4">This Week's Schedule</h2>
            <div className="space-y-4">
              {weekDays.map((day, index) => {
                const dayTasks = getTasksForDate(day);
                const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][index];
                const dateStr = day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                const isToday = day.toDateString() === today.toDateString();
                
                return (
                  <div
                    key={index}
                    className={`border rounded-lg p-4 ${isToday ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-lg">{dayName}</h3>
                        <div className="text-sm text-gray-600">{dateStr}</div>
                      </div>
                      {dayTasks.length > 0 && (
                        <div className="text-sm text-gray-600">
                          {dayTasks.reduce((sum, task) => sum + task.estimatedHours, 0)}h total
                        </div>
                      )}
                    </div>
                    
                    {dayTasks.length === 0 ? (
                      <div className="text-sm text-gray-400 italic">No tasks scheduled</div>
                    ) : (
                      <div className="space-y-2">
                        {dayTasks.map((task) => (
                          <div key={task.id} className="flex items-center gap-3 text-sm">
                            <div className="w-1 h-8 bg-blue-500 rounded-full" />
                            <div className="flex-1">
                              <div>{task.title}</div>
                              <div className="text-gray-500">{task.subject}</div>
                            </div>
                            <div className="text-gray-600">{task.estimatedHours}h</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
