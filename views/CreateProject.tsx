
import React, { useState } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { ProjectType } from '../types';
import { ArrowLeft, Plus, Target, Zap } from 'lucide-react';
import Button from '../components/Button';

const CreateProject: React.FC = () => {
  const navigate = useNavigate();
  const { addProject } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: ProjectType.SAAS,
    tags: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
    
    addProject({
      name: formData.name,
      description: formData.description,
      type: formData.type,
      tags: tagsArray
    });

    navigate('/');
  };

  return (
    <div className="min-h-full bg-brand-surface dark:bg-brand-darkSurface flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-brand-dark transition-all mb-8 font-bold text-xs uppercase tracking-widest dark:text-slate-500 dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-brand-primary/5 border border-white/20 dark:border-slate-800 overflow-hidden">
          <div className="p-10 md:p-14">
            <header className="mb-10">
              <div className="w-14 h-14 bg-evolut-gradient rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-brand-primary/20">
                <Plus size={28} />
              </div>
              <h1 className="text-3xl font-extrabold text-brand-dark tracking-tight dark:text-white">Iniciar Novo Projeto</h1>
              <p className="text-slate-500 font-medium mt-2 dark:text-slate-400">Dê um nome e defina a categoria da sua ideia.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 dark:text-slate-500">Nome do Produto</label>
                <input
                  autoFocus
                  required
                  type="text"
                  placeholder="Ex: App de Biohacking, Suplemento Nootrópico..."
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-lg font-bold text-brand-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 dark:text-slate-500">Categoria</label>
                  <div className="relative">
                    <select
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold text-brand-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all appearance-none cursor-pointer"
                      value={formData.type}
                      onChange={e => setFormData({ ...formData, type: e.target.value as ProjectType })}
                    >
                      {Object.values(ProjectType).map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Target size={16} className="text-slate-400" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 dark:text-slate-500">Tags Iniciais</label>
                  <input
                    type="text"
                    placeholder="MVP, Pesquisa..."
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold text-brand-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                    value={formData.tags}
                    onChange={e => setFormData({ ...formData, tags: e.target.value })}
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full py-5 text-base uppercase tracking-widest"
                rightIcon={<Zap size={18} className="fill-white" />}
              >
                Criar Repositório
              </Button>
            </form>
          </div>
          
          <div className="bg-slate-50/50 p-6 border-t border-slate-100 flex items-center justify-center gap-6 dark:bg-slate-800/50 dark:border-slate-800">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase dark:text-slate-500">
              <Target size={14} />
              Foco em Execução
            </div>
            <div className="w-1 h-1 bg-slate-200 rounded-full dark:bg-slate-600"></div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase dark:text-slate-500">
              Pesquisa de Mercado
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;
