/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WarliArt from './components/WarliArt';

type Tab = 'diary' | 'gallery' | 'tasks';

interface DiaryEntry {
  id: number;
  date: string;
  text: string;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('diary');

  // --- Diary State ---
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([]);
  const [newDiaryEntry, setNewDiaryEntry] = useState('');

  // Load entries from localStorage on initial render
  useEffect(() => {
    try {
      const savedEntries = localStorage.getItem('diaryEntries');
      if (savedEntries) {
        setDiaryEntries(JSON.parse(savedEntries));
      }
    } catch (error) {
      console.error("Failed to load or parse diary entries from localStorage", error);
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
    } catch (error) {
      console.error("Failed to save diary entries to localStorage", error);
    }
  }, [diaryEntries]);


  const handleSaveDiaryEntry = () => {
    if (newDiaryEntry.trim() === '') return;

    const entry: DiaryEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      text: newDiaryEntry,
    };

    setDiaryEntries([entry, ...diaryEntries]); // Prepend new entry
    setNewDiaryEntry('');
  };

  const renderDiary = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="bg-gray-800/50 border border-gray-700/80 rounded-lg p-6 shadow-2xl shadow-teal-500/10 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-emerald-400 mb-4">What's on your mind today?</h2>
          <textarea
            value={newDiaryEntry}
            onChange={(e) => setNewDiaryEntry(e.target.value)}
            className="w-full h-40 bg-gray-900/70 border border-gray-600 rounded-md p-4 text-gray-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition duration-200"
            placeholder="Start writing..."
            aria-label="New diary entry"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSaveDiaryEntry}
              disabled={!newDiaryEntry.trim()}
              className="w-full sm:w-auto flex items-center justify-center font-semibold py-2.5 px-6 rounded-md transition-all duration-200 bg-gradient-to-br from-emerald-500 to-teal-400 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-500/30"
            >
              Save Entry
            </button>
          </div>
        </div>

        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-300 border-b border-gray-700 pb-2 mb-4">Past Entries</h3>
            {diaryEntries.length > 0 ? (
                diaryEntries.map(entry => (
                    <div key={entry.id} className="bg-gray-800/50 border border-gray-700/60 rounded-lg p-4 shadow-md backdrop-blur-sm animate-fade-in">
                        <p className="text-sm text-gray-400 mb-2">{new Date(entry.date).toLocaleString()}</p>
                        <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{entry.text}</p>
                    </div>
                ))
            ) : (
                <div className="text-center py-12">
                    <p className="text-gray-500">No entries yet.</p>
                    <p className="text-gray-400">Write your first thought above!</p>
                </div>
            )}
        </div>
      </div>
    );
  }


  const renderContent = () => {
    switch (activeTab) {
      case 'diary':
        return renderDiary();
      case 'gallery':
        return <div className="text-center p-8 text-gray-400">Gallery feature is coming soon.</div>;
      case 'tasks':
        return <div className="text-center p-8 text-gray-400">Tasks feature is coming soon.</div>;
      default:
        return null;
    }
  };
  
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans relative overflow-x-hidden">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="p-4 md:p-8 max-w-4xl mx-auto relative z-10">
        {renderContent()}
      </main>
      <WarliArt className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 text-teal-400/10 transform -translate-x-1/4 translate-y-1/4" />
      <WarliArt className="absolute bottom-0 right-0 w-48 h-48 md:w-64 md:h-64 text-teal-400/10 transform translate-x-1/4 translate-y-1/4 scale-x-[-1]" />
    </div>
  );
};

export default App;
