import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LoginPageProps {
  onNavigateToSignup: () => void;
}

export function LoginPage({ onNavigateToSignup }: LoginPageProps) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="flex h-screen">
      {/* Left Side - White */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-500" />
            <span className="text-xl">StudyFlow</span>
          </div>
          
          <h1 className="text-3xl mb-2">Welcome back!</h1>
          <p className="text-gray-600 mb-8">Sign in to continue your learning journey</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm mb-2">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm mb-2">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>
          
          <p className="text-center mt-6 text-sm text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={onNavigateToSignup}
              className="text-blue-500 hover:underline"
            >
              Create an account
            </button>
          </p>
        </div>
      </div>
      
      {/* Right Side - Blue Gradient */}
      <div className="flex-1 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-8">
        <div className="text-white max-w-md text-center">
          <div className="mb-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1752920299210-0b727800ea50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwbGlicmFyeXxlbnwxfHx8fDE3NjQxNDMyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Students studying"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <h2 className="text-3xl mb-4">Stay organized. Beat deadlines. Study smarter.</h2>
          <p className="text-blue-100">
            Your ultimate companion for academic success. Plan your tasks, track deadlines, and achieve your goals.
          </p>
        </div>
      </div>
    </div>
  );
}
