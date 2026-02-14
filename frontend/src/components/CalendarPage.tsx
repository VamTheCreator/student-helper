import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Task } from '../context/AppContext';

export function CalendarPage() {
  const { tasks } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 1)); // November 2025
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const getTasksForDay = (day: number): Task[] => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter(task => task.deadline === dateStr);
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  };

  const calendarDays = [];
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl mb-6">Calendar</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center py-2 text-gray-600">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }
              
              const dayTasks = getTasksForDay(day);
              const hasTasks = dayTasks.length > 0;
              const isToday = day === 26 && month === 10; // November 26, 2025
              
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`aspect-square p-2 border rounded-lg hover:bg-gray-50 transition-colors ${
                    isToday ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  } ${selectedDay === day ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <div className="text-right">{day}</div>
                  {hasTasks && (
                    <div className="flex justify-center mt-1 gap-1">
                      {dayTasks.slice(0, 3).map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-blue-500 rounded-full" />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Task Popup */}
        {selectedDay !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="text-xl">
                  Tasks for {monthNames[month]} {selectedDay}, {year}
                </h3>
                <button
                  onClick={() => setSelectedDay(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-4">
                {getTasksForDay(selectedDay).length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No tasks for this day</p>
                ) : (
                  <div className="space-y-3">
                    {getTasksForDay(selectedDay).map((task) => (
                      <div key={task.id} className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="mb-2">{task.title}</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>Subject: <span className="text-gray-900">{task.subject}</span></div>
                          <div>Difficulty: {task.difficulty}/5</div>
                          <div>Estimated: {task.estimatedHours}h</div>
                          <div>Status: <span className={
                            task.status === 'completed' ? 'text-green-600' :
                            task.status === 'in-progress' ? 'text-blue-600' : 'text-gray-600'
                          }>{task.status}</span></div>
                          {task.notes && (
                            <div className="mt-2 pt-2 border-t border-gray-200">
                              {task.notes}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
