import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar as CalendarIcon } from 'lucide-react';

interface AddTaskPageProps {
  onNavigate: (page: string) => void;
}

export function AddTaskPage({ onNavigate }: AddTaskPageProps) {
  const { addTask } = useApp();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [deadline, setDeadline] = useState('');
  const [difficulty, setDifficulty] = useState(3);
  const [estimatedHours, setEstimatedHours] = useState(1);
  const [notes, setNotes] = useState('');

  const subjects = [
    'Mathematics',
    'Biology',
    'Chemistry',
    'Physics',
    'Computer Science',
    'English',
    'History',
    'Geography',
    'Art',
    'Music',
    'Physical Education',
    'Foreign Language',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask({
      title,
      subject,
      deadline,
      difficulty,
      estimatedHours,
      notes,
      status: 'pending',
    });
    // Reset form
    setTitle('');
    setSubject('Mathematics');
    setDeadline('');
    setDifficulty(3);
    setEstimatedHours(1);
    setNotes('');
    // Navigate back to dashboard
    onNavigate('dashboard');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl mb-6">Add New Task</h1>
        
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <div className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm mb-2">Task Title</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Complete Chapter 5 Assignment"
                required
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-sm mb-2">Subject</label>
              <select
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {subjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="deadline" className="block text-sm mb-2">Deadline</label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm mb-3">Difficulty (1-5 stars)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setDifficulty(star)}
                    className={`w-12 h-12 rounded-lg border-2 transition-colors ${
                      star <= difficulty
                        ? 'bg-yellow-400 border-yellow-500'
                        : 'bg-gray-100 border-gray-300'
                    }`}
                  >
                    {star}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label htmlFor="estimatedHours" className="block text-sm mb-2">
                Estimated Hours
              </label>
              <input
                id="estimatedHours"
                type="number"
                min="0.5"
                step="0.5"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(parseFloat(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="notes" className="block text-sm mb-2">Notes</label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Add any additional notes or details..."
              />
            </div>
            
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors"
              >
                Add Task
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
