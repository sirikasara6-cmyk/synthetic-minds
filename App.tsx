
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Camera, 
  BookOpen, 
  Mic, 
  CloudSun, 
  Menu,
  X,
  Sprout
} from 'lucide-react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import PestScanner from './components/PestScanner';
import SchemesExplorer from './components/SchemesExplorer';
import VoiceAssistant from './components/VoiceAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: AppTab.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppTab.CHATS, label: 'AI Chat', icon: MessageSquare },
    { id: AppTab.PEST_SCANNER, label: 'Pest Scanner', icon: Camera },
    { id: AppTab.SCHEMES, label: 'Govt Schemes', icon: BookOpen },
    { id: AppTab.VOICE, label: 'Voice Help', icon: Mic },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-stone-50">
      {/* Sidebar - Desktop */}
      <nav className="hidden md:flex flex-col w-64 bg-emerald-900 text-white p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-white p-2 rounded-lg">
            <Sprout className="text-emerald-700 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">KrishiSahay</h1>
        </div>
        
        <div className="flex-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                ? 'bg-emerald-700 text-white shadow-lg' 
                : 'text-emerald-100 hover:bg-emerald-800'
              }`}
            >
              <tab.icon size={20} />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-emerald-800 text-emerald-200 text-sm">
          <p>© 2024 KrishiSahay AI</p>
          <p className="mt-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Online Mode
          </p>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-emerald-900 text-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Sprout className="text-green-400" />
          <span className="text-xl font-bold">KrishiSahay</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-emerald-900 text-white z-40 flex flex-col pt-20 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileMenuOpen(false);
              }}
              className={`flex items-center gap-4 py-5 text-xl border-b border-emerald-800 ${
                activeTab === tab.id ? 'text-green-400' : ''
              }`}
            >
              <tab.icon size={24} />
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-auto relative">
        <div className="max-w-6xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
          {activeTab === AppTab.DASHBOARD && <Dashboard onNavigate={setActiveTab} />}
          {activeTab === AppTab.CHATS && <ChatInterface />}
          {activeTab === AppTab.PEST_SCANNER && <PestScanner />}
          {activeTab === AppTab.SCHEMES && <SchemesExplorer />}
          {activeTab === AppTab.VOICE && <VoiceAssistant />}
        </div>
      </main>

      {/* Mobile Quick Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === tab.id ? 'text-emerald-700' : 'text-stone-400'
            }`}
          >
            <tab.icon size={20} />
            <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
