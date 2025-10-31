
import React from 'react';
import StatusIndicator from './StatusIndicator';
import { CloseIcon } from './Icons';

interface HeaderProps {
  activeTab: 'projects' | 'clients' | 'contact' | null;
  onTabToggle: (tab: 'projects' | 'clients' | 'contact') => void;
  onClose: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabToggle, onClose }) => {
  return (
    <header className="flex-shrink-0 [transform:translateZ(40px)] z-20">
      <div className="flex justify-between items-center border-b-2 border-sky-300/30 pb-3">
        <h1 className="font-montserrat text-2xl md:text-4xl font-bold text-gray-800 text-shadow tracking-widest">
          ASTON ARCHITECTURES
        </h1>
        <div className="flex items-center space-x-4 md:space-x-6">
          <button onClick={() => onTabToggle('projects')} className="transition-opacity hover:opacity-80">
            <StatusIndicator label="PROJECTS" status="active" />
          </button>
          <button onClick={() => onTabToggle('contact')} className="transition-opacity hover:opacity-80">
            <StatusIndicator label="CONTACT" status="warning" />
          </button>
          <button onClick={() => onTabToggle('clients')} className="transition-opacity hover:opacity-80">
            <StatusIndicator label="CLIENTS" status="approved" />
          </button>
          {activeTab && (
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 transition-colors">
              <CloseIcon className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;