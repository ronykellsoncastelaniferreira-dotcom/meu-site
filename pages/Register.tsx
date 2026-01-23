
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, UserRole, UserStatus } from '../types';

interface RegisterProps {
  users: User[];
  onRegister: (users: User[]) => void;
}

const RegisterPage: React.FC<RegisterProps> = ({ users, onRegister }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      name,
      email,
      role: UserRole.MEMBER,
      status: UserStatus.PENDING,
      joinedAt: new Date().toISOString(),
      paymentStatus: 'UP_TO_DATE'
    };
    onRegister([...users, newUser]);
    setMsg('Cadastro enviado com sucesso! Aguarde aprovação da Mesa Diretora.');
    setTimeout(() => navigate('/login'), 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-800">Solicitar Admissão</h1>
            <p className="text-slate-500 mt-2">Junte-se à nossa associação</p>
          </div>

          {!msg ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="exemplo@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Crie uma senha forte"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg"
              >
                Cadastrar
              </button>
            </form>
          ) : (
            <div className="p-6 bg-emerald-50 text-emerald-800 rounded-xl font-bold text-center animate-pulse">
              {msg}
            </div>
          )}

          <div className="text-center mt-6">
            <Link to="/login" className="text-slate-500 hover:text-blue-600 font-medium">
              Voltar para o Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
