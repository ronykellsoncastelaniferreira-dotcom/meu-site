
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, UserRole, UserStatus, Association, Poll, ShowcaseItem, Invitation, PrivateMessage, FontSizePreference } from './types';
import { getStore, saveUsers, saveAssociations, savePolls, saveShowcase, saveInvitations, saveMessages, saveCurrentUser } from './store';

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
import AssistantPage from './pages/Assistant';
import ManualPage from './pages/Manual';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [associations, setAssociations] = useState<Association[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [showcase, setShowcase] = useState<ShowcaseItem[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [messages, setMessages] = useState<PrivateMessage[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [previewRole, setPreviewRole] = useState<UserRole | null>(null);

  useEffect(() => {
    const store = getStore();
    setUsers(store.users);
    setAssociations(store.associations);
    setPolls(store.polls);
    setShowcase(store.showcase);
    setInvitations(store.invitations);
    setMessages(store.messages);
    setCurrentUser(store.currentUser);
  }, []);

  // Hook de Acessibilidade: Sincroniza o DOM com a preferência do usuário
  useEffect(() => {
    const activeSize = currentUser?.fontSizePreference || 'SMALL';
    document.documentElement.setAttribute('data-font-size', activeSize);
    
    // Log técnico para auditoria de acessibilidade
    console.debug(`[Acessibilidade] Escala de fonte aplicada: ${activeSize}`);
  }, [currentUser?.id, currentUser?.fontSizePreference]);

  const handleUpdateUsers = (newUsers: User[]) => { 
    setUsers(newUsers); 
    saveUsers(newUsers);
    
    if (currentUser) {
      const updatedCurrent = newUsers.find(u => u.id === currentUser.id);
      if (updatedCurrent) {
        setCurrentUser(updatedCurrent);
        saveCurrentUser(updatedCurrent);
      }
    }
  };

  const handleUpdateAssociations = (newAssocs: Association[]) => { setAssociations(newAssocs); saveAssociations(newAssocs); };
  const handleUpdatePolls = (newPolls: Poll[]) => { setPolls(newPolls); savePolls(newPolls); };
  const handleUpdateShowcase = (newItems: ShowcaseItem[]) => { setShowcase(newItems); saveShowcase(newItems); };
  const handleUpdateInvitations = (newInvites: Invitation[]) => { setInvitations(newInvites); saveInvitations(newInvites); };
  
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    saveCurrentUser(user);
    setPreviewRole(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    saveCurrentUser(null);
    setPreviewRole(null);
    // Reseta para o padrão ao deslogar
    document.documentElement.setAttribute('data-font-size', 'SMALL');
  };

  const isFounder = currentUser?.role === UserRole.FOUNDER;
  const filteredUsers = isFounder ? users : users.filter(u => u.associationId === currentUser?.associationId);
  const filteredPolls = isFounder ? polls : polls.filter(p => p.associationId === currentUser?.associationId);
  const filteredShowcase = isFounder ? showcase : showcase.filter(s => s.associationId === currentUser?.associationId);
  const currentAssoc = associations.find(a => a.id === currentUser?.associationId);
  
  const currentStatute = "Estatuto Social da Associação GPA Pro. Focado em gestão eficiente e transparência.";

  const effectiveRole = (isFounder && previewRole) ? previewRole : (currentUser?.role || UserRole.MEMBER);
  const effectiveUser = currentUser ? { ...currentUser, role: effectiveRole } : null;

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col h-screen overflow-hidden">
        {currentUser && effectiveUser ? (
          <div className="flex flex-1 overflow-hidden h-full">
            <Sidebar 
              user={effectiveUser} 
              actualRole={currentUser.role}
              isOpen={isSidebarOpen} 
              setIsOpen={setIsSidebarOpen} 
              onLogout={handleLogout}
            />
            <div className="flex-1 flex flex-col overflow-hidden h-full">
              <Navbar 
                assocName={currentAssoc?.name || 'GPA Pro Platform'} 
                user={currentUser} 
                previewRole={previewRole}
                setPreviewRole={setPreviewRole}
                onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
              />
              
              {isFounder && previewRole && (
                <div className="bg-amber-600 text-white px-4 py-2 text-xs font-black flex items-center justify-center gap-4 shadow-inner">
                  <span>MODO TESTE: {previewRole}</span>
                  <button onClick={() => setPreviewRole(null)} className="bg-white text-amber-700 px-3 py-1 rounded-full text-[10px]">RESTAURAR FUNDADOR</button>
                </div>
              )}

              <main className="flex-1 content-area p-4 md:p-6 lg:p-8">
                <Routes>
                  <Route path="/" element={<Dashboard user={effectiveUser} users={filteredUsers} polls={filteredPolls} />} />
                  <Route path="/assistente" element={<AssistantPage currentUser={effectiveUser} assocName={currentAssoc?.name || 'GPA Pro'} statute={currentStatute} />} />
                  <Route path="/manual" element={<ManualPage user={effectiveUser} />} />
                  <Route path="/vitrine" element={<ShowcasePage currentUser={effectiveUser} showcaseItems={filteredShowcase} onUpdateShowcase={handleUpdateShowcase} />} />
                  <Route path="/usuarios" element={<UserManagement currentUser={effectiveUser} users={filteredUsers} invitations={invitations} onUpdateUsers={handleUpdateUsers} onUpdateInvitations={handleUpdateInvitations} />} />
                  <Route path="/financeiro" element={<FinancePage currentUser={effectiveUser} users={filteredUsers} />} />
                  <Route path="/configuracoes" element={<SettingsPage currentUser={currentUser} users={users} config={{name: currentAssoc?.name || '', statute: ''}} onUpdateConfig={() => {}} onUpdateUsers={handleUpdateUsers} />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="/login" element={<LoginPage users={users} associations={associations} invitations={invitations} onLogin={handleLogin} onUpdateUsers={handleUpdateUsers} onUpdateAssociations={handleUpdateAssociations} />} />
            <Route path="/registrar" element={<RegisterPage users={users} invitations={invitations} onRegister={handleUpdateUsers} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </div>
    </Router>
  );
};

export default App;
