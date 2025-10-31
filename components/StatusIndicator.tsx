
import React from 'react';

interface StatusIndicatorProps {
  label: string;
  status: 'active' | 'queue' | 'approved' | 'offline' | 'warning';
}

const statusStyles = {
  active: 'bg-green-500',
  queue: 'bg-amber-500',
  approved: 'bg-sky-500',
  offline: 'bg-slate-500',
  warning: 'bg-yellow-500',
};

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ label, status }) => {
  const colorClass = statusStyles[status] || 'bg-slate-500';

  return (
    <div className="hidden md:flex items-center space-x-2">
      <div className={`w-2.5 h-2.5 rounded-full ${colorClass} shadow-lg ${colorClass === 'bg-slate-500' ? '' : 'animate-pulse'}`}></div>
      <span className="font-roboto-mono text-xs uppercase text-gray-600 tracking-wider">{label}</span>
    </div>
  );
};

export default StatusIndicator;