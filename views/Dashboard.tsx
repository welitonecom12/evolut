
import React from 'react';
import { useStore } from '../store';
import { ProjectType } from '../types';
import { Search, Filter, Plus, Clock, Tag, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Button from '../components/Button';

const Dashboard: React.FC = () => {
  const { projects, loading } = useStore();
  const [search, setSearch] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<string>('all');

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                         p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesType = typeFilter === 'all' || p.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-brand-dark dark:text-white tracking-tight mb-2">
            Meus Projetos
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Gerencie seu portfólio de inovação e produtos.
          </p>
        </div>
        <Link to="/new">
          <Button size="lg" leftIcon={<Plus size={20} />}>
            Novo Projeto
          </Button>
        </Link>
      </header>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 bg-white dark:bg-slate-900/50 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome, tag ou contexto..."
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none focus:ring-0 text-brand-dark dark:text-white placeholder-slate-400 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="h-auto w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
        <div className="flex items-center gap-3 px-2">
          <Filter className="text-slate-400" size={20} />
          <select 
            className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-600 dark:text-slate-300 cursor-pointer py-3 pr-8"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">Todos os tipos</option>
            {Object.values(ProjectType).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-3xl p-8 h-72 animate-pulse dark:bg-slate-900 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div className="w-24 h-6 bg-slate-100 rounded-lg dark:bg-slate-800"></div>
                <div className="w-8 h-8 bg-slate-100 rounded-full dark:bg-slate-800"></div>
              </div>
              <div className="w-3/4 h-8 bg-slate-100 rounded-lg mb-4 dark:bg-slate-800"></div>
              <div className="w-full h-20 bg-slate-100 rounded-xl mb-6 dark:bg-slate-800"></div>
              <div className="flex gap-2 mb-6">
                <div className="w-16 h-6 bg-slate-100 rounded-full dark:bg-slate-800"></div>
                <div className="w-16 h-6 bg-slate-100 rounded-full dark:bg-slate-800"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-16 text-center dark:bg-slate-900/50 dark:border-slate-800">
          <div className="w-20 h-20 bg-brand-surface rounded-full flex items-center justify-center mx-auto mb-6 dark:bg-slate-800">
            <Plus className="text-brand-primary/50 dark:text-brand-primary" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-2">Nenhum projeto encontrado</h3>
          <p className="text-slate-500 max-w-md mx-auto mb-8 dark:text-slate-400">
            Comece criando seu primeiro projeto para centralizar suas ideias e acelerar seu desenvolvimento.
          </p>
          <Link to="/new">
            <Button>Criar meu primeiro projeto</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <Link 
              key={project.id} 
              to={`/project/${project.id}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 hover:shadow-2xl hover:shadow-brand-primary/10 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                  project.type === ProjectType.SAAS ? 'bg-blue-50 text-brand-primary dark:bg-blue-900/20 dark:text-blue-400' :
                  project.type === ProjectType.PHYSICAL ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400' :
                  'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                  {project.type}
                </span>
                <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                   <ArrowUpRight size={16} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-brand-primary transition-colors dark:text-white dark:group-hover:text-blue-400">
                {project.name}
              </h3>
              
              <p className="text-slate-500 text-sm line-clamp-2 mb-6 leading-relaxed dark:text-slate-400 h-10">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-slate-50 text-slate-600 px-3 py-1 rounded-full border border-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                    <Tag size={10} className="text-slate-400" />
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="text-[11px] font-semibold bg-slate-50 text-slate-400 px-2 py-1 rounded-full border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between dark:border-slate-800/50">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                  <Clock size={14} />
                  {formatDistanceToNow(new Date(project.updatedAt), { addSuffix: true, locale: ptBR })}
                </div>
                <span className="text-xs font-bold text-brand-dark dark:text-slate-300 bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-lg">
                  {project.blocks.length} blocos
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
