import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Plus, Pencil, Trash2, FolderOpen, ListChecks, ArrowRight } from 'lucide-react';

interface List {
  id: number;
  title: string;
  description?: string | null;
}

interface Props {
  lists: List[];
}

export default function Index({ lists }: Props) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<List | null>(null);

  const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
    title: '',
    description: '',
  });

  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'My Lists', href: '/lists' },
  ];

  /* ---------------- ACTIONS ---------------- */

  const openCreate = () => {
    reset();
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (list: List) => {
    setEditing(list);
    setData({
      title: list.title,
      description: list.description ?? '',
    });
    setOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      put(`/lists/${editing.id}`, {
        onSuccess: () => {
          setOpen(false);
          reset();
        },
      });
    } else {
      post('/lists', {
        onSuccess: () => {
          setOpen(false);
          reset();
        },
      });
    }
  };

  const deleteList = (id: number) => {
    if (confirm('Are you sure? This will delete the list and all tasks inside it.')) {
      destroy(`/lists/${id}`);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="My Lists" />

      {/* --- MAIN WRAPPER: Responsive to Theme --- */}
      <div className="max-w-full mx-auto p-4 sm:p-8 space-y-10 bg-background text-foreground min-h-screen transition-colors duration-300">
        
        {/* --- HERO HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-card p-10 rounded-[2.5rem] border border-border shadow-2xl dark:shadow-none transition-all">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight">My Collections</h1>
            <p className="text-muted-foreground font-medium text-lg italic">Organize your daily workflow into dedicated categories.</p>
          </div>

          <button 
            onClick={openCreate} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-100 dark:shadow-none transition-all hover:scale-[1.02] active:scale-95 rounded-2xl h-14 px-10 font-black uppercase tracking-widest text-xs"
          >
            <Plus className="h-5 w-5 mr-3 stroke-[4px]" />
            New List
          </button>
        </div>

        {/* --- GRID LAYOUT --- */}
        {lists.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 bg-muted/30 border-4 border-dashed border-border rounded-[4rem] transition-all">
            <div className="bg-card p-8 rounded-full shadow-lg mb-8 animate-bounce border border-border">
               <FolderOpen className="h-16 w-16 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-black">Your collection is empty</h3>
            <p className="text-muted-foreground mt-2 mb-8 font-medium">Create a list to start tracking your progress.</p>
            <Button variant="outline" onClick={openCreate} className="h-14 px-8 rounded-2xl font-black border-indigo-200 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 uppercase tracking-widest text-xs transition-all">
              Initialize First List
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10">
            {lists.map((list) => (
              <Card key={list.id} className="group relative overflow-hidden rounded-[3rem] border border-border shadow-xl dark:shadow-none hover:shadow-2xl hover:shadow-indigo-100 dark:hover:border-indigo-500/50 transition-all duration-500 flex flex-col bg-card border-t-8 border-t-transparent hover:border-t-indigo-500">
                
                <CardHeader className="pb-4 pt-10 px-10">
                  <div className="flex justify-between items-start">
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-950/50 rounded-3xl group-hover:bg-indigo-600 transition-all duration-500">
                      <ListChecks className="h-7 w-7 text-indigo-600 dark:text-indigo-400 group-hover:text-white" />
                    </div>
                    
                    {/* Hover-only quick actions */}
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-10 w-10 text-muted-foreground hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-2xl"
                        onClick={() => openEdit(list)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-10 w-10 text-muted-foreground hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-2xl"
                        onClick={() => deleteList(list.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <CardTitle className="text-2xl font-black mt-8 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
                    {list.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow px-10 pb-6">
                  <p className="text-muted-foreground text-sm font-semibold line-clamp-3 leading-relaxed">
                    {list.description || "No specific details provided for this collection."}
                  </p>
                </CardContent>

                <CardFooter className="p-10 pt-0">
                  <Link
                    href={`/lists/${list.id}/tasks`}
                    className="w-full flex items-center justify-center gap-3 py-5 bg-slate-900 dark:bg-slate-800 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-3xl group-hover:bg-indigo-600 transition-all duration-500 shadow-lg dark:shadow-none group-hover:shadow-indigo-200"
                  >
                    View Tasks <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* --- MODAL DIALOG --- */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[480px] rounded-[3.5rem] p-12 border border-border bg-card shadow-2xl overflow-hidden">
            <DialogHeader className="space-y-4">
              <DialogTitle className="text-4xl font-black tracking-tighter">
                {editing ? 'Update' : 'Initialize'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground font-bold text-base leading-relaxed">
                {editing ? 'Make changes to your existing category.' : 'Start a new category for better task management.'}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={submit} className="space-y-10 mt-8">
              <div className="space-y-4">
                <Label htmlFor="title" className="font-black text-[10px] uppercase tracking-[0.2em] text-indigo-500 ml-2">Display Title</Label>
                <Input
                  id="title"
                  placeholder="Personal Goals..."
                  className="rounded-[1.5rem] border-none bg-muted/50 focus:bg-background focus:ring-[6px] focus:ring-indigo-500/20 focus:border-indigo-400 h-16 px-6 font-bold text-foreground transition-all placeholder:text-muted-foreground/50"
                  value={data.title}
                  onChange={(e) => setData('title', e.target.value)}
                  required
                />
                {errors.title && <span className="text-red-500 text-[10px] font-black uppercase ml-2">{errors.title}</span>}
              </div>

              <div className="space-y-4">
                <Label htmlFor="description" className="font-black text-[10px] uppercase tracking-[0.2em] text-indigo-500 ml-2">Summary (Optional)</Label>
                <Input
                  id="description"
                  placeholder="Keep it brief..."
                  className="rounded-[1.5rem] border-none bg-muted/50 focus:bg-background focus:ring-[6px] focus:ring-indigo-500/20 focus:border-indigo-400 h-16 px-6 font-bold text-foreground transition-all placeholder:text-muted-foreground/50"
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                />
              </div>

              <div className="flex gap-5 pt-4">
                <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-[1.5rem] h-16 font-black text-muted-foreground hover:text-foreground hover:bg-muted uppercase tracking-widest text-[10px]"
                >
                    Dismiss
                </Button>
                <Button
                  type="submit"
                  disabled={processing}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-[1.5rem] h-16 shadow-2xl shadow-indigo-100 dark:shadow-none uppercase tracking-[0.2em] text-[10px] transition-all"
                >
                  {editing ? 'Apply' : 'Confirm'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}