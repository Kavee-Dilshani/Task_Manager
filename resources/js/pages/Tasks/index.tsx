import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Tag, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Circle,
  X,
  LayoutGrid
} from 'lucide-react';

export default function Index({ tasks = { data: [], links: [] }, filters, list, lists }: any) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const baseUrl = list ? `/lists/${list.id}/tasks` : '/tasks';

  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'My Lists', href: '/lists' },
  ];

  const { data, setData, post, processing, reset, errors } = useForm({
    title: '',
    description: '',
    due_date: '',
    list_id: list ? list.id : (lists[0]?.id || ''),
    is_completed: false,
  });

  const openCreateModal = () => {
    setEditingTask(null);
    reset();
    setIsModalOpen(true);
  };

  const openEditModal = (task: any) => {
    setEditingTask(task);
    setData({
      title: task.title,
      description: task.description || '',
      due_date: task.due_date || '',
      list_id: task.list_id,
      is_completed: !!task.is_completed,
    });
    setIsModalOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      router.post(`/tasks/${editingTask.id}`, {
        _method: 'put',
        ...data
      }, {
        onSuccess: () => {
          setIsModalOpen(false);
          reset();
        },
      });
    } else {
      post('/tasks', {
        onSuccess: () => {
          setIsModalOpen(false);
          reset();
        },
      });
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title={list ? `Tasks - ${list.title}` : "Tasks"} />

      {/* --- ADD THIS STYLE TAG TO FIX BROWSER DATE ICON --- */}
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(var(--is-dark, 0));
        }
        .dark { --is-dark: 1; }
      `}</style>

      <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex justify-center w-full">
        <div className="w-full max-w-[1600px] p-6 lg:p-10 space-y-8">
          
          {/* --- HEADER SECTION --- */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 bg-card p-8 rounded-[2.5rem] border border-border shadow-lg dark:shadow-none">
            <div className="flex items-center gap-5">
              <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg">
                  <LayoutGrid className="text-white" size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tight leading-none uppercase">
                  {list ? list.title : 'All Activities'}
                </h1>
                <p className="text-muted-foreground font-bold text-sm mt-2 tracking-wide uppercase opacity-70">
                    Precision Workflow Management
                </p>
              </div>
            </div>
            
            <button 
              onClick={openCreateModal} 
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-500/20"
            >
              <Plus size={18} strokeWidth={4} />
              New Activity
            </button>
          </div>

          {/* --- SEARCH & FILTER SECTION --- */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow text-foreground">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Find a specific task..."
                defaultValue={filters?.search}
                className="w-full pl-14 pr-4 py-4 bg-card border border-border rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-base shadow-sm placeholder:text-muted-foreground"
                onChange={(e) => router.get(baseUrl, { search: e.target.value, filter: filters?.filter }, { preserveState: true })}
              />
            </div>
            <div className="relative text-foreground">
              <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <select
                defaultValue={filters?.filter ?? 'all'}
                className="pl-14 pr-12 py-4 bg-card border border-border rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-base appearance-none min-w-[240px] cursor-pointer shadow-sm"
                onChange={(e) => router.get(baseUrl, { filter: e.target.value, search: filters?.search }, { preserveState: true })}
              >
                <option value="all">Every Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          {/* --- TASK LIST CONTAINER --- */}
          <div className="bg-card border border-border rounded-[3rem] shadow-sm overflow-hidden transition-all">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/30 border-b border-border text-foreground">
                    <th className="px-10 py-6 font-black uppercase text-[10px] tracking-[0.2em]">Task Details</th>
                    <th className="px-10 py-6 font-black uppercase text-[10px] tracking-[0.2em]">Target Date</th>
                    {!list && <th className="px-10 py-6 font-black uppercase text-[10px] tracking-[0.2em]">Group</th>}
                    <th className="px-10 py-6 font-black uppercase text-[10px] tracking-[0.2em] text-center">Status</th>
                    <th className="px-10 py-6 font-black uppercase text-[10px] tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tasks.data.length === 0 ? (
                    <tr><td colSpan={6} className="p-24 text-center text-muted-foreground font-black text-xl italic opacity-40">Your workflow is currently empty.</td></tr>
                  ) : (
                    tasks.data.map((task: any) => (
                      <tr key={task.id} className="hover:bg-indigo-500/5 transition-all group">
                        <td className="px-10 py-8">
                          <div className="font-black text-lg group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight text-foreground">{task.title}</div>
                          <div className="text-sm text-muted-foreground font-bold mt-1 line-clamp-1 opacity-70">{task.description || 'No additional notes.'}</div>
                        </td>
                        <td className="px-10 py-8">
                          <div className="flex items-center gap-2 font-black text-sm text-foreground">
                            {/* FIXED: Added text-foreground so icon shows in Dark Mode */}
                            <Calendar size={16} className="text-indigo-500 dark:text-indigo-400" />
                            {task.due_date || 'N/A'}
                          </div>
                        </td>
                        {!list && (
                          <td className="px-10 py-8">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-muted text-foreground border border-border rounded-xl text-[10px] font-black uppercase tracking-widest">
                              {/* FIXED: Forced icon to use current text color */}
                              <Tag size={12} className="text-current" />
                              {task.list?.title}
                            </span>
                          </td>
                        )}
                        <td className="px-10 py-8 text-center">
                          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                            task.is_completed 
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                          }`}>
                            {task.is_completed ? 'Finished' : 'Waiting'}
                          </span>
                        </td>
                        <td className="px-10 py-8 text-right space-x-2">
                          <button onClick={() => openEditModal(task)} className="p-3 text-muted-foreground hover:text-indigo-600 hover:bg-muted rounded-2xl transition-all shadow-sm"><Edit3 size={18} /></button>
                          <button 
                            onClick={() => { if(confirm('Delete?')) router.delete(`/tasks/${task.id}`) }} 
                            className="p-3 text-muted-foreground hover:text-red-600 hover:bg-muted rounded-2xl transition-all shadow-sm"
                          ><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* --- CENTERED MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xl flex items-center justify-center z-50 p-6 animate-in fade-in duration-300 text-foreground">
          <div className="bg-card rounded-[3rem] shadow-2xl w-full max-w-xl border border-border overflow-hidden transform animate-in zoom-in-95 duration-200">
            <div className="p-10 border-b border-border flex justify-between items-center bg-muted/20">
              <div>
                <h3 className="font-black text-3xl tracking-tighter uppercase text-foreground">{editingTask ? 'Refine Task' : 'New Task'}</h3>
                <p className="text-muted-foreground text-xs font-black mt-1 uppercase tracking-[0.2em] opacity-60">System Configuration</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-muted rounded-full text-muted-foreground hover:text-foreground transition-all"><X size={28} /></button>
            </div>
            
            <form onSubmit={submit} className="p-10 space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 ml-1">Activity Title</label>
                <input 
                  type="text" required placeholder="What is the goal?"
                  className="w-full bg-muted/40 border border-border rounded-2xl h-14 px-6 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-card transition-all font-black text-lg text-foreground placeholder:text-muted-foreground/40" 
                  value={data.title} onChange={e => setData('title', e.target.value)} 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 ml-1">Technical Notes</label>
                <textarea 
                  placeholder="Notes..."
                  className="w-full bg-muted/40 border border-border rounded-2xl p-6 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-card transition-all font-bold text-base text-foreground placeholder:text-muted-foreground/40" 
                  rows={2} value={data.description} onChange={e => setData('description', e.target.value)} 
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 ml-1">Deadline</label>
                  {/* FIXED: Date Input with custom color logic for browser icons */}
                  <input 
                    type="date" 
                    className="w-full bg-muted/40 border border-border rounded-2xl h-14 px-6 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-card transition-all font-black text-foreground" 
                    value={data.due_date} onChange={e => setData('due_date', e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 ml-1">Group</label>
                  <select 
                    className="w-full bg-muted/40 border border-border rounded-2xl h-14 px-6 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-card transition-all font-black appearance-none cursor-pointer text-foreground" 
                    value={data.list_id} onChange={e => setData('list_id', e.target.value)}
                  >
                    {lists.map((l: any) => (<option key={l.id} value={l.id} className="bg-card text-foreground">{l.title}</option>))}
                  </select>
                </div>
              </div>

              <div 
                className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                    data.is_completed ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-500/20' : 'bg-muted/20 border-transparent hover:border-indigo-500/20'}`}
                onClick={() => setData('is_completed', !data.is_completed)}
              >
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${data.is_completed ? 'bg-white border-white' : 'bg-card border-border'}`}>
                  {data.is_completed && <CheckCircle2 size={18} className="text-indigo-600" />}
                </div>
                <label className={`text-xs font-black uppercase tracking-[0.2em] cursor-pointer select-none ${data.is_completed ? 'text-white' : 'text-foreground opacity-70'}`}>
                  Finalize Task
                </label>
              </div>

              <div className="flex gap-4 pt-6 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-muted-foreground font-black uppercase tracking-widest text-[10px] hover:text-foreground">Abort</button>
                <button 
                  type="submit" disabled={processing} 
                  className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}