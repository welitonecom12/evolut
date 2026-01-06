import React from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { Layout, Home as HomeIcon, PlusCircle, Bell, Search, Settings, ChevronRight, LogOut, User, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import Logo from '../components/Logo';

const SidebarLink = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active?: boolean }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
      active 
        ? 'bg-brand-primary/10 text-brand-primary font-bold shadow-sm' 
        : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 hover:text-brand-primary dark:hover:text-white'
    }`}
  >
    <Icon size={20} className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
    <span className="text-sm tracking-wide">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto opacity-50" />}
  </Link>
);

export default function AppLayout() {
  const location = useLocation();
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="flex h-screen w-full bg-brand-surface dark:bg-brand-darkSurface text-brand-dark overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-72 border-r border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex flex-col h-full relative z-20">
        <div className="p-8">
          <Link to="/" className="block hover:opacity-80 transition-opacity">
            <Logo className="h-10" />
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          <div className="pb-4">
             <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-2">Menu Principal</p>
             <SidebarLink to="/" icon={HomeIcon} label="Dashboard" active={location.pathname === '/'} />
             <SidebarLink to="/reminders" icon={Bell} label="Lembretes" active={location.pathname === '/reminders'} />
          </div>
          
          <div className="pt-2">
            <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-2">Gerenciamento</p>
            <SidebarLink to="/new" icon={PlusCircle} label="Novo Projeto" active={location.pathname === '/new'} />
          </div>
        </nav>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800/50">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-4 border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-cyan flex items-center justify-center text-white shadow-lg shadow-brand-primary/20">
                  <span className="font-bold text-lg">{user?.email?.charAt(0).toUpperCase()}</span>
               </div>
               <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-brand-dark truncate dark:text-white">
                    {user?.user_metadata?.full_name || 'Usuário'}
                  </p>
                  <p className="text-xs text-slate-500 truncate dark:text-slate-400 font-medium">{user?.email}</p>
               </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
             <ThemeToggle />
             <button 
              onClick={handleSignOut}
              className="flex items-center justify-center gap-2 px-3 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
              title="Sair"
            >
              <LogOut size={18} />
              <span className="text-xs font-bold">Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto notion-scroll relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-white to-transparent dark:from-slate-900/50 pointer-events-none z-0" />
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
