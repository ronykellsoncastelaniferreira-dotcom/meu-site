
import React, { useState } from 'react';
import { User, UserRole, ShowcaseItem, ShowcaseItemStatus } from '../types';

interface ShowcaseProps {
  currentUser: User;
  showcaseItems: ShowcaseItem[];
  onUpdateShowcase: (items: ShowcaseItem[]) => void;
}

const ShowcasePage: React.FC<ShowcaseProps> = ({ currentUser, showcaseItems, onUpdateShowcase }) => {
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  // Form fields
  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    value: number;
    observations: string;
    images: string[];
  }>({
    name: '',
    description: '',
    value: 0,
    observations: '',
    images: []
  });

  const isBoard = currentUser.role === UserRole.FOUNDER || currentUser.role === UserRole.BOARD;

  const handleSuggestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      const updated = showcaseItems.map(item => 
        item.id === isEditing ? { ...item, ...formData } : item
      );
      onUpdateShowcase(updated);
    } else {
      const newItem: ShowcaseItem = {
        id: Math.random().toString(36).substring(7),
        ...formData,
        status: ShowcaseItemStatus.PENDING,
        suggestedBy: currentUser.id,
        suggestedByName: currentUser.name,
        associationId: currentUser.associationId
      };
      onUpdateShowcase([...showcaseItems, newItem]);
    }
    resetForm();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const availableSlots = 3 - formData.images.length;
    const filesToProcess = Array.from(files).slice(0, availableSlots);

    filesToProcess.forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, base64String].slice(0, 3)
        }));
      };
      reader.readAsDataURL(file);
    });
    // Reset input value to allow re-selection of same file if needed
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', value: 0, observations: '', images: [] });
    setShowModal(false);
    setIsEditing(null);
  };

  const handleStatusChange = (id: string, status: ShowcaseItemStatus) => {
    const updated = showcaseItems.map(item => 
      item.id === id ? { ...item, status } : item
    );
    onUpdateShowcase(updated);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este item?')) {
      onUpdateShowcase(showcaseItems.filter(item => item.id !== id));
    }
  };

  const handleEdit = (item: ShowcaseItem) => {
    setFormData({
      name: item.name,
      description: item.description,
      value: item.value,
      observations: item.observations,
      images: item.images || []
    });
    setIsEditing(item.id);
    setShowModal(true);
  };

  const publicItems = showcaseItems.filter(item => item.status === ShowcaseItemStatus.APPROVED);
  const pendingItems = showcaseItems.filter(item => item.status === ShowcaseItemStatus.PENDING);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Vitrine Associativa</h2>
          <p className="text-slate-500 font-medium">Produtos e serviços recomendados para a nossa comunidade.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black shadow-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <i className="fa-solid fa-lightbulb"></i> Sugerir item para a Vitrine
        </button>
      </div>

      {/* Admin view for Pending Items */}
      {isBoard && pendingItems.length > 0 && (
        <section className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-200 text-amber-700 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-clock-rotate-left"></i>
            </div>
            <h3 className="text-xl font-black text-amber-800">Sugestões Pendentes</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingItems.map(item => (
              <div key={item.id} className="bg-white border border-amber-100 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="h-32 bg-slate-100 rounded-xl overflow-hidden mb-2 relative">
                   {item.images && item.images.length > 0 ? (
                      <>
                        <img src={item.images[0]} className="w-full h-full object-cover" alt={item.name} />
                        {item.images.length > 1 && (
                          <span className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                            + {item.images.length - 1} foto(s)
                          </span>
                        )}
                      </>
                   ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                         <i className="fa-solid fa-image text-3xl"></i>
                      </div>
                   )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs font-bold text-blue-600 uppercase">Por: {item.suggestedByName}</p>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">{item.description}</p>
                <p className="text-lg font-black text-emerald-600">R$ {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                <div className="pt-4 flex gap-2">
                  <button 
                    onClick={() => handleStatusChange(item.id, ShowcaseItemStatus.APPROVED)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl font-bold text-sm"
                  >
                    Aprovar
                  </button>
                  <button 
                    onClick={() => handleEdit(item)}
                    className="p-2 text-slate-400 hover:text-blue-600"
                    title="Editar"
                  >
                    <i className="fa-solid fa-pen"></i>
                  </button>
                  <button 
                    onClick={() => handleStatusChange(item.id, ShowcaseItemStatus.REJECTED)}
                    className="p-2 text-slate-400 hover:text-red-600"
                    title="Recusar"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Public Showcase Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {publicItems.length > 0 ? (
          publicItems.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="h-40 bg-slate-100 flex items-center justify-center text-slate-300 relative">
                {item.images && item.images.length > 0 ? (
                   <img src={item.images[0]} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.name} />
                ) : (
                   <i className="fa-solid fa-box-open text-6xl opacity-50"></i>
                )}
                {isBoard && (
                   <div className="absolute top-4 right-4 flex gap-2">
                      <button onClick={() => handleEdit(item)} className="w-8 h-8 bg-white/90 hover:bg-white text-slate-600 rounded-full shadow-sm flex items-center justify-center backdrop-blur">
                        <i className="fa-solid fa-pen text-xs"></i>
                      </button>
                      <button onClick={() => handleDelete(item)} className="w-8 h-8 bg-white/90 hover:bg-white text-red-600 rounded-full shadow-sm flex items-center justify-center backdrop-blur">
                        <i className="fa-solid fa-trash text-xs"></i>
                      </button>
                   </div>
                )}
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-black text-xl text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed h-15">
                  {item.description}
                </p>
                <div className="flex justify-between items-center pt-2">
                   <span className="text-2xl font-black text-emerald-600">R$ {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 text-slate-300 rounded-full flex items-center justify-center mx-auto">
               <i className="fa-solid fa-store-slash text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-400">Nenhum item publicado na vitrine ainda.</h3>
            <p className="text-slate-500">Aproveite para sugerir algo clicando no botão acima!</p>
          </div>
        )}
      </div>

      {/* Suggestion Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-800 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-black tracking-tight">
                {isEditing ? 'Editar Item da Vitrine' : 'Sugerir item para a Vitrine'}
              </h3>
              <button onClick={resetForm} className="text-slate-400 hover:text-white transition-colors">
                <i className="fa-solid fa-xmark text-2xl"></i>
              </button>
            </div>
            <form onSubmit={handleSuggestion} className="p-8 space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-500 uppercase tracking-widest">Nome do Item</label>
                <input 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-3 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-bold"
                  placeholder="Ex: Consultoria Jurídica Express"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-500 uppercase tracking-widest">Descrição</label>
                <textarea 
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-5 py-3 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-medium h-32 resize-none"
                  placeholder="Descreva detalhadamente o item ou serviço..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-500 uppercase tracking-widest">Valor Sugerido (R$)</label>
                  <input 
                    type="number"
                    step="0.01"
                    required
                    value={formData.value}
                    onChange={e => setFormData({...formData, value: parseFloat(e.target.value)})}
                    className="w-full px-5 py-3 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-black text-lg text-emerald-600"
                  />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-black text-slate-500 uppercase tracking-widest">Membro</label>
                   <div className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-400">
                     {isEditing ? 'Gestão' : 'Sugestão'}
                   </div>
                </div>
              </div>

              {/* Minimalist Image Upload Section */}
              <div className="flex items-center gap-3 py-2">
                <label className="cursor-pointer flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors group">
                  <span className="text-xl group-active:scale-90 transition-transform">📷</span>
                  <span className="text-xs font-black uppercase tracking-widest">Adicionar fotos</span>
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleImageChange}
                    disabled={formData.images.length >= 3}
                  />
                </label>
                
                <div className="flex gap-2">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shadow-sm group">
                      <img src={img} className="w-full h-full object-cover" alt="" />
                      <button 
                        type="button" 
                        onClick={() => removeImage(idx)}
                        className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remover foto"
                      >
                        <i className="fa-solid fa-xmark text-xs"></i>
                      </button>
                    </div>
                  ))}
                  {formData.images.length === 0 && (
                    <span className="text-[10px] text-slate-300 font-bold uppercase italic mt-1">(Opcional)</span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-slate-500 uppercase tracking-widest">Observações (Interno)</label>
                <input 
                  value={formData.observations}
                  onChange={e => setFormData({...formData, observations: e.target.value})}
                  className="w-full px-5 py-3 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none"
                  placeholder="Instruções para a Mesa Diretora..."
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-6 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  Descartar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-black shadow-lg transition-all active:scale-95"
                >
                  {isEditing ? 'Salvar Alterações' : 'Enviar Sugestão'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowcasePage;
