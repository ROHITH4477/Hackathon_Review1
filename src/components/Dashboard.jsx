import React, { useState, useEffect } from 'react';
import PhysicalHealthTab from './PhysicalHealthTab';
import MentalHealthTab from './MentalHealthTab';
import ResourcesTab from './ResourcesTab';
import DailyQuote from './DailyQuote';
import { initialResources, initialPrograms } from '../utils/mockData';

const Dashboard = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('physical');
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    const storedPrograms = JSON.parse(localStorage.getItem('wellnessPrograms'));
    if (storedPrograms) {
      setPrograms(storedPrograms);
    } else {
      setPrograms(initialPrograms);
    }
  }, []);

  const tabs = [
    { id: 'physical', label: 'Physical Health', icon: '💪' },
    { id: 'mental', label: 'Mental Health', icon: '🧠' },
    { id: 'programs', label: 'Wellness Programs', icon: '🧘' },
    { id: 'resources', label: 'Resources', icon: '🏥' }
  ];

  const handleJoinProgram = (id) => {
    const updatedPrograms = programs.map(p => {
      if (p.id === id) {
        return { ...p, participants: p.participants + 1 };
      }
      return p;
    });
    setPrograms(updatedPrograms);
    localStorage.setItem('wellnessPrograms', JSON.stringify(updatedPrograms));
    alert('🎉 Successfully joined the program! Your journey begins now.');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'physical':
        return <PhysicalHealthTab />;
      case 'mental':
        return <MentalHealthTab />;
      case 'programs':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program) => (
              <div key={program.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-gray-900">{program.title}</h3>
                  <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">{program.duration}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{program.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-gray-500 font-medium">👥 {program.participants} Enrolled</span>
                  <button
                    onClick={() => handleJoinProgram(program.id)}
                    className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Join Program
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      case 'resources':
        return <ResourcesTab />;
      default:
        return <PhysicalHealthTab />;
    }
  };

  return (
    <div className="fade-in pb-12">
      {/* Hero Section */}
      <div
        className="relative rounded-3xl mb-12 overflow-hidden text-white shadow-2xl transform hover:scale-[1.01] transition-transform duration-500"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '300px'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-pink-500 opacity-20 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full py-20 px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-indigo-200">{currentUser.name}</span>!
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl font-light">
            Your personal sanctuary for physical vitality and mental peace.
          </p>
        </div>
      </div>

      {/* API Integration: Daily Quote */}
      <DailyQuote />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {/* Quick Stats / Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all duration-300 transform hover:-translate-y-2 ${activeTab === tab.id
                ? 'ring-4 ring-purple-400 ring-opacity-50 shadow-2xl scale-105'
                : 'hover:shadow-xl'
                }`}
              style={{
                background: activeTab === tab.id ? 'white' : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className={`absolute top-0 right-0 w-24 h-24 opacity-10 rounded-bl-full ${tab.id === 'physical' ? 'bg-blue-500' :
                tab.id === 'mental' ? 'bg-purple-500' :
                  tab.id === 'programs' ? 'bg-pink-500' : 'bg-green-500'
                }`}></div>

              <div className="relative z-10">
                <div className={`text-4xl mb-4 p-3 rounded-2xl inline-block ${tab.id === 'physical' ? 'bg-blue-100 text-blue-600' :
                  tab.id === 'mental' ? 'bg-purple-100 text-purple-600' :
                    tab.id === 'programs' ? 'bg-pink-100 text-pink-600' : 'bg-green-100 text-green-600'
                  }`}>
                  {tab.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{tab.label}</h3>
                <p className="text-sm text-gray-500 mt-2 font-medium">
                  {tab.id === 'physical' ? 'Track fitness & nutrition' :
                    tab.id === 'mental' ? 'Mindfulness & support' :
                      tab.id === 'programs' ? 'Join wellness challenges' : 'Campus health services'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tab Content */}
        <div className="glass-panel rounded-3xl p-8 min-h-[500px] shadow-xl border border-white/50">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-800 flex items-center">
              {tabs.find(t => t.id === activeTab)?.icon}
              <span className="ml-3">{tabs.find(t => t.id === activeTab)?.label}</span>
            </h2>
          </div>
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;