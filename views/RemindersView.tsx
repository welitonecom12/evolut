
import React from 'react';
import { useStore } from '../store';
import { Bell, Calendar, ChevronRight, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format, isPast, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const RemindersView: React.FC = () => {
  const { getReminders, updateBlock, deleteBlock } = useStore();
  const reminders = getReminders();

  const handleToggle = (projectId: string, reminderId: string, completed: boolean) => {
    updateBlock(projectId, reminderId, { metadata: { completed } });
  };

  const pending = reminders.filter(r => !r.completed);
  const completedReminders = reminders.filter(r => r.completed);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3 dark:text-white">
          <Bell className="text-amber-500" size={32} />
          Central de Lembretes
        </h1>
        <p className="text-slate-500 mt-1 dark:text-slate-400">Acompanhe todos os seus prazos e insights críticos.</p>
      </header>

      <div className="space-y-12">
        <section>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2 dark:text-slate-500">
            Pendente
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-bold dark:bg-slate-800 dark:text-slate-400">
              {pending.length}
            </span>
          </h2>
          
          {pending.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-xl p-8 text-center text-slate-400 text-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-500">
              Tudo em dia! Nenhum lembrete pendente no momento.
            </div>
          ) : (
            <div className="grid gap-4">
              {pending.map(reminder => {
                const isOverdue = isPast(new Date(reminder.date)) && !isToday(new Date(reminder.date));
                return (
                  <div key={reminder.id} className={`bg-white border-l-4 p-5 rounded-xl border border-slate-200 flex items-start justify-between group hover:shadow-lg hover:shadow-slate-100 transition-all dark:bg-slate-900 dark:border-slate-800 dark:hover:shadow-slate-900/50 ${
                    isOverdue ? 'border-l-red-500' : 'border-l-amber-500'
                  }`}>
                    <div className="flex gap-4">
                       <button 
                        onClick={() => handleToggle(reminder.projectId, reminder.id, true)}
                        className="mt-1 w-6 h-6 rounded-full border-2 border-slate-200 flex items-center justify-center text-transparent hover:text-slate-300 hover:border-slate-400 transition-colors dark:border-slate-700 dark:hover:text-slate-500"
                       >
                         <CheckCircle2 size={16} />
                       </button>
                       <div>
                         <p className="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors dark:text-white dark:group-hover:text-blue-400">
                            {reminder.text || 'Sem texto'}
                         </p>
                         <div className="flex items-center gap-4 mt-2">
                           <Link to={`/project/${reminder.projectId}`} className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors dark:text-slate-500 dark:hover:text-white">
                             <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] uppercase dark:bg-slate-800">{reminder.projectName}</span>
                             <ChevronRight size={12} />
                           </Link>
                           <div className={`flex items-center gap-1 text-xs font-medium ${isOverdue ? 'text-red-500 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'}`}>
                             <Calendar size={14} />
                             {format(new Date(reminder.date), "d 'de' MMM", { locale: ptBR })}
                             {isOverdue && <span className="font-bold uppercase text-[9px] bg-red-100 px-1 rounded ml-1 dark:bg-red-900/30 dark:text-red-300">Vencido</span>}
                           </div>
                         </div>
                       </div>
                    </div>
                    <button 
                      onClick={() => deleteBlock(reminder.projectId, reminder.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 rounded transition-all dark:text-slate-600 dark:hover:text-red-400 dark:hover:bg-red-900/20"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {completedReminders.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 dark:text-slate-500">Concluídos</h2>
            <div className="grid gap-3 opacity-60">
              {completedReminders.map(reminder => (
                <div key={reminder.id} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between dark:bg-slate-900 dark:border-slate-800">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleToggle(reminder.projectId, reminder.id, false)}
                      className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white"
                    >
                      <CheckCircle2 size={14} />
                    </button>
                    <p className="text-sm font-medium text-slate-500 line-through dark:text-slate-500">{reminder.text}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase dark:text-slate-600">{reminder.projectName}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default RemindersView;
