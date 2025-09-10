/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { JournalIcon, ImageIcon, ChecklistIcon } from './icons';

type Tab = 'diary' | 'gallery' | 'tasks';

interface HeaderProps {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: Tab, name: string, icon: React.ReactNode }[] = [
    { id: 'diary', name: 'Diary', icon: <JournalIcon className="w-5 h-5 mr-2" /> },
    { id: 'gallery', name: 'Gallery', icon: <ImageIcon className="w-5 h-5 mr-2" /> },
    { id: 'tasks', name: 'Tasks', icon: <ChecklistIcon className="w-5 h-5 mr-2" /> },
  ];

  return (
    <header className="w-full py-3 px-4 md:px-8 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold tracking-tight text-gray-100 hidden sm:block">
            Personal Diary
          </h1>
          
          <div className="w-full sm:w-auto bg-gray-800/80 border border-gray-700/80 rounded-lg p-1.5 flex items-center justify-center gap-1.5 backdrop-blur-sm">
            {tabs.map(tab => (
                 <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full sm:w-auto flex items-center justify-center capitalize font-semibold py-2.5 px-6 rounded-md transition-all duration-200 text-base ${
                        activeTab === tab.id
                        ? 'bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg shadow-teal-500/30' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                >
                    {tab.icon}
                    {tab.name}
                </button>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
