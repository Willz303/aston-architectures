
import React, { useState } from 'react';
import InteractiveContainer from './components/InteractiveContainer';
import ProjectDisplay from './components/ProjectDisplay';
import Header from './components/Header';
import BackgroundImage from './components/BackgroundGrid';
import DropdownPanel from './components/DropdownPanel';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'clients' | 'contact' | null>(null);

  const handleTabToggle = (tab: 'projects' | 'clients' | 'contact') => {
    setActiveTab(prev => (prev === tab ? null : tab));
  };

  const handleClose = () => {
    setActiveTab(null);
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden flex flex-col items-center justify-center bg-gray-100 p-4 md:p-8 [perspective:1000px]">
      <BackgroundImage />
      <InteractiveContainer>
        <div className="relative w-full h-full p-4 md:p-8 flex flex-col border border-sky-300/30 bg-white/60 rounded-lg [transform-style:preserve-3d] transition-all duration-300 ease-out backdrop-blur-md box-shadow overflow-hidden">
          <Header activeTab={activeTab} onTabToggle={handleTabToggle} onClose={handleClose} />
          <ProjectDisplay />
          <DropdownPanel activeTab={activeTab} />
        </div>
      </InteractiveContainer>
    </main>
  );
};

export default App;