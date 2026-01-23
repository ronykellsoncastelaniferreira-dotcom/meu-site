
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, UserRole, UserStatus, AssociationConfig, Poll, ShowcaseItem } from './types';
import { getStore, saveUsers, saveConfig, savePolls, saveCurrentUser, saveShowcase } from './store';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import StatutePage from './pages/Statute';
import PollsPage from './pages/Polls';
import FinancePage from './pages/Finance';
import SettingsPage from './pages/Settings';
import RegisterPage from './pages/Register';
import ShowcasePage from './pages/Showcase';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [config, setConfig] = useState<AssociationConfig>({ name: '', statute: '' });
  const [polls, setPolls] = useState<Poll[]>([]);
  const [showcase, setShowcase] = useState<ShowcaseItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const store = getStore();
    setUsers(store.users);
    setConfig(store.config);
    setPolls(store.polls);
    setShowcase(store.showcase);
    setCurrentUser(store.currentUser);
  }, []);

  const handleUpdateUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    saveUsers(newUsers);
  };

  const handleUpdateConfig = (newConfig: AssociationConfig) => {
    setConfig(newConfig);
    saveConfig(newConfig);
  };

  const handleUpdatePolls = (newPolls: Poll[]) => {
    setPolls(newPolls);
    savePolls(newPolls);
  };

  const handleUpdateShowcase = (newItems: ShowcaseItem[]) => {
    setShowcase(newItems);
    saveShowcase(newItems);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    saveCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    saveCurrentUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col h-screen overflow-hidden">
        {currentUser ? (
          <div className="flex flex-1 overflow-hidden h-full">
            <Sidebar 
              user={currentUser} 
              isOpen={isSidebarOpen} 
              setIsOpen={setIsSidebarOpen} 
              onLogout={handleLogout}
            />
            <div className="flex-1 flex flex-col overflow-hidden h-full">
              <Navbar 
                assocName={config.name} 
                user={currentUser} 
                onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
              />
              <main className="flex-1 content-area p-4 md:p-6 lg:p-8">
                <Routes>
                  <Route path="/" element={<Dashboard user={currentUser} users={users} polls={polls} />} />
                  <Route path="/vitrine" element={<ShowcasePage currentUser={currentUser} showcaseItems={showcase} onUpdateShowcase={handleUpdateShowcase} />} />
                  <Route path="/usuarios" element={<UserManagement currentUser={currentUser} users={users} onUpdateUsers={handleUpdateUsers} />} />
                  <Route path="/estatuto" element={<StatutePage currentUser={currentUser} config={config} onUpdateConfig={handleUpdateConfig} />} />
                  <Route path="/enquetes" element={<PollsPage currentUser={currentUser} polls={polls} onUpdatePolls={handleUpdatePolls} />} />
                  <Route path="/financeiro" element={<FinancePage currentUser={currentUser} users={users} />} />
                  <Route path="/configuracoes" element={<SettingsPage currentUser={currentUser} config={config} onUpdateConfig={handleUpdateConfig} />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="/login" element={<LoginPage config={config} onLogin={handleLogin} users={users} onUpdateUsers={handleUpdateUsers} />} />
            <Route path="/registrar" element={<RegisterPage users={users} onRegister={handleUpdateUsers} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </div>
    </Router>
  );
};

export default App;
