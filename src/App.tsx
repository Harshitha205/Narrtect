import React, { useState } from 'react';
import Header from './components/Header';
import StoryFeed from './components/StoryFeed';
import RecordingModal from './components/RecordingModal';
import StorytellerBot from './components/StorytellerBot';
import ProfilePanel from './components/ProfilePanel';
import ConsentModal from './components/ConsentModal';
import { StoryProvider } from './contexts/StoryContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  const [activeView, setActiveView] = useState<'feed' | 'record' | 'bot' | 'profile'>('feed');
  const [showConsent, setShowConsent] = useState(false);

  return (
    <UserProvider>
      <StoryProvider>
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
          <Header 
            activeView={activeView} 
            setActiveView={setActiveView}
            onShowConsent={() => setShowConsent(true)}
          />
          
          <main className="container mx-auto px-4 py-6 max-w-6xl">
            {activeView === 'feed' && <StoryFeed />}
            {activeView === 'record' && <RecordingModal onClose={() => setActiveView('feed')} />}
            {activeView === 'bot' && <StorytellerBot />}
            {activeView === 'profile' && <ProfilePanel />}
          </main>

          {showConsent && (
            <ConsentModal onClose={() => setShowConsent(false)} />
          )}
        </div>
      </StoryProvider>
    </UserProvider>
  );
}

export default App;