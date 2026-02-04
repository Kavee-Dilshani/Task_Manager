import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function Dashboard({ stats, lists = [], recentTasks = [] }: any) {
  const data = stats || { totalLists: 0, totalTasks: 0, CompletedTasks: 0, pendingTasks: 0 };

  return (
    <AppLayout>
      <Head title="Dashboard" />

      {/* Main Container - Uses CSS Variables for theme switching */}
      <div className="min-h-screen bg-background text-foreground p-4 sm:p-8 transition-colors duration-300">
        <div className="max-w-full mx-auto">
          
          {/* --- TOP HEADER --- */}
          <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
            <div>
              <h1 className="text-4xl font-black tracking-tight">Overview</h1>
              <p className="text-muted-foreground font-medium text-lg mt-1">Hello! Here is what's happening with your projects today.</p>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <Link
                href="/lists"
                className="flex-1 lg:flex-none text-center px-6 py-3 bg-card border border-border text-foreground font-bold rounded-2xl shadow-sm hover:shadow-md hover:bg-accent transition-all active:scale-95"
              >
                📂 Manage Lists
              </Link>
              <Link
                href="/tasks"
                className="flex-1 lg:flex-none text-center px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all active:scale-95"
              >
                📝 All Tasks
              </Link>
            </div>
          </header>

          {/* --- STATS GRID --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
            <StatCard title="Active Lists" value={data.totalLists} icon="📁" trend="Total folders" color="indigo" />
            <StatCard title="Total Tasks" value={data.totalTasks} icon="⚡" trend="Assigned to you" color="slate" />
            <StatCard title="Completed" value={data.CompletedTasks} icon="🎉" trend="Great job!" color="emerald" />
            <StatCard title="Pending" value={data.pendingTasks} icon="⏳" trend="Needs attention" color="amber" />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* --- RECENT LISTS --- */}
            <div className="xl:col-span-4 bg-card rounded-[2rem] border border-border p-8 shadow-xl dark:shadow-none">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black">Your Lists</h2>
                <Link href="/lists" className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:opacity-80 bg-indigo-50 dark:bg-indigo-950/30 px-3 py-1 rounded-full">See All</Link>
              </div>
              <div className="space-y-4">
                {lists.length > 0 ? lists.map((l: any) => (
                  <Link 
                    key={l.id} 
                    href={`/lists/${l.id}/tasks`}
                    className="flex items-center justify-between p-4 bg-background border border-border rounded-2xl group hover:bg-indigo-600 dark:hover:bg-indigo-600 transition-all duration-300"
                  >
                    <span className="font-bold text-foreground group-hover:text-white transition-colors">{l.title}</span>
                    <span className="text-indigo-400 group-hover:text-indigo-200 text-xl">→</span>
                  </Link>
                )) : (
                  <p className="text-muted-foreground text-center py-10 font-medium">No lists yet.</p>
                )}
              </div>
            </div>

            {/* --- RECENT TASKS --- */}
            <div className="xl:col-span-8 bg-card rounded-[2rem] border border-border p-8 shadow-xl dark:shadow-none">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black">Recent Tasks</h2>
                <Link href="/tasks" className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:opacity-80 bg-indigo-50 dark:bg-indigo-950/30 px-3 py-1 rounded-full">All Activity</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-muted-foreground border-b border-border">
                      <th className="pb-4 font-black uppercase text-[11px] tracking-widest">Task Title</th>
                      <th className="pb-4 font-black uppercase text-[11px] tracking-widest text-center">Status</th>
                      <th className="pb-4 font-black uppercase text-[11px] tracking-widest text-right">Added</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentTasks.length > 0 ? recentTasks.map((t: any) => (
                      <tr key={t.id} className="group hover:bg-accent/50 transition-colors">
                        <td className="py-5">
                          <p className="font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{t.title}</p>
                          <p className="text-xs text-muted-foreground font-medium">{t.description || 'No notes added'}</p>
                        </td>
                        <td className="py-5 text-center">
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tight ${
                            t.is_completed 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' 
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
                          }`}>
                            {t.is_completed ? 'Finished' : 'Waiting'}
                          </span>
                        </td>
                        <td className="py-5 text-right text-muted-foreground font-bold text-xs">
                          {new Date(t.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={3} className="py-20 text-center text-muted-foreground font-medium">Your task list is empty.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

{/* --- REUSABLE STAT CARD COMPONENT --- */}
function StatCard({ title, value, icon, trend, color }: any) {
  const colors: any = {
    indigo: "border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20",
    emerald: "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20",
    amber: "border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20",
    slate: "border-slate-800 text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50"
  };

  return (
    <div className={`p-8 rounded-[2rem] border-b-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 ${colors[color]}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="text-3xl">{icon}</div>
        <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">{trend}</span>
      </div>
      {/* Numbers are explicitly forced to Foreground for better visibility in Dark Mode */}
      <h4 className="text-4xl font-black text-foreground mb-1">{value}</h4>
      <p className="text-xs font-bold opacity-60 uppercase tracking-widest">{title}</p>
    </div>
  );
}