
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, UserRole, UserStatus, Association, Invitation } from '../types';
import { saveAssociations } from '../store';

interface RegisterProps {
  users: User[];
  invitations: Invitation[];
  onRegister: (users: User[]) => void;
}

const RegisterPage: React.FC<RegisterProps> = ({ users, invitations, onRegister }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [assocName, setAssocName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const registerEmail = email.toLowerCase().trim();
    
    // Check if user is being invited or creating a new association
    const invite = invitations.find(i => i.email === registerEmail);
    
    if (invite) {
      // Flow 1: Invited User
      const newUser: User = {
        id: Math.random().toString(36).substring(7),
        name,
        email: registerEmail,
        role: invite.role,
        status: UserStatus.APPROVED, // Automatic approval for invited
        joinedAt: new Date().toISOString(),
        paymentStatus: 'UP_TO_DATE',
        associationId: invite.associationId
      };
      onRegister([...users, newUser]);
      setSuccess(true);
    } else {
      // Flow 2: Primary User (Creating Association)
      if (!assocName) {
        setError('Para criar uma nova associação, você deve definir o nome dela.');
        return;
      }
      
      const newAssocId = `assoc_${Math.random().toString(36).substring(7)}`;
      const newUserId = `user_${Math.random().toString(36).substring(7)}`;
      
      const newAssoc: Association = {
        id: newAssocId,
        name: assocName,
        ownerId: newUserId,
        createdAt: new Date().toISOString()
      };
      
      const newUser: User = {
        id: newUserId,
        name,
        email: registerEmail,
        role: UserRole.BOARD,
        status: UserStatus.APPROVED,
        joinedAt: new Date().toISOString(),
        paymentStatus: 'UP_TO_DATE',
        associationId: newAssocId,
        isPrimary: true
      };

      // Persistence for association list (manual because of prop structure)
      const existing = JSON.parse(localStorage.getItem('assoc_v4_list') || '[]');
      saveAssociations([...existing, newAssoc]);
      
      onRegister([...users, newUser]);
      setSuccess(true);
    }
    
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900">
      <div className="w-full max-w-lg">
        <div className="bg-white p-12 md:p-16 rounded-[60px] shadow-2xl space-y-10">
          <div className="text-center">
            <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Novo Registro</h1>
            <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Acesso ao GPA Pro</p>
          </div>

          {success ? (
            <div className="p-10 bg-emerald-50 text-emerald-700 rounded-[35px] text-center space-y-4">
               <i className="fa-solid fa-circle-check text-5xl"></i>
               <p className="text-xl font-black">Cadastro Realizado!</p>
               <p className="font-bold">Redirecionando para o login...</p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nome Completo</label>
                <input required value={name} onChange={e => setName(e.target.value)} className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold outline-none focus:border-blue-500 transition-all"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">E-mail</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[25px] font-bold outline-none focus:border-blue-500 transition-all"/>
              </div>
              
              {!invitations.find(i => i.email === email.toLowerCase().trim()) && (
                <div className="p-8 bg-blue-50 rounded-[35px] border-2 border-blue-100 space-y-4">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Nova Associação Detectada</p>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome da Associação</label>
                    <input value={assocName} onChange={e => setAssocName(e.target.value)} placeholder="Ex: Moradores do Bosque" className="w-full px-6 py-4 bg-white border-2 border-blue-200 rounded-2xl font-black text-lg text-blue-700 outline-none"/>
                  </div>
                </div>
              )}

              {error && <p className="text-red-500 text-xs font-bold text-center px-4">{error}</p>}

              <button type="submit" className="w-full bg-blue-600 text-white py-6 rounded-[30px] font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/10 active:scale-95">
                Confirmar Cadastro
              </button>
            </form>
          )}

          <div className="text-center">
            <Link to="/login" className="text-slate-400 font-bold hover:text-slate-800 transition-colors uppercase text-[10px] tracking-widest">Já sou membro / Voltar</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
