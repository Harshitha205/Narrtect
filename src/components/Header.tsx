import React from 'react';
import { Mic, BookOpen, Bot, User, Shield, Globe } from 'lucide-react';

interface HeaderProps {
  activeView: 'feed' | 'record' | 'bot' | 'profile';
  setActiveView: (view: 'feed' | 'record' | 'bot' | 'profile') => void;
  onShowConsent: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onShowConsent }) => {
  return (
    <header className="bg-white shadow-lg border-b-4 border-orange-400">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">StoryKeeper</h1>
              <p className="text-sm text-gray-600">Preserve • Translate • Share</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setActiveView('feed')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'feed' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-orange-100'
              }`}
            >
              <Globe className="w-5 h-5" />
              <span>Discover</span>
            </button>
            
            <button
              onClick={() => setActiveView('record')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'record' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-orange-100'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>Record</span>
            </button>
            
            <button
              onClick={() => setActiveView('bot')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'bot' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-orange-100'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>AI Stories</span>
            </button>

            <button
              onClick={onShowConsent}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-orange-600 transition-colors"
              title="Privacy & Cultural Rights"
            >
              <Shield className="w-5 h-5" />
            </button>
          </nav>

          {/* Profile Button */}
          <button
            onClick={() => setActiveView('profile')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              activeView === 'profile' 
                ? 'bg-orange-500 text-white shadow-lg' 
                : 'text-gray-700 hover:bg-orange-100'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="hidden sm:inline">Profile</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex justify-around">
          <button
            onClick={() => setActiveView('feed')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'feed' ? 'text-orange-600' : 'text-gray-600'
            }`}
          >
            <Globe className="w-6 h-6" />
            <span className="text-xs mt-1">Discover</span>
          </button>
          
          <button
            onClick={() => setActiveView('record')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'record' ? 'text-orange-600' : 'text-gray-600'
            }`}
          >
            <Mic className="w-6 h-6" />
            <span className="text-xs mt-1">Record</span>
          </button>
          
          <button
            onClick={() => setActiveView('bot')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'bot' ? 'text-orange-600' : 'text-gray-600'
            }`}
          >
            <Bot className="w-6 h-6" />
            <span className="text-xs mt-1">AI Stories</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;