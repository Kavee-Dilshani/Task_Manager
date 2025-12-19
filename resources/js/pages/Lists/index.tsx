import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Plus, Pencil, Trash2 } from 'lucide-react';

interface List {
  id: number;
  title: string;
  description?: string;
}

interface Props {
  lists: List[];
}

export default function Index({ lists }: Props) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<List | null>(null);

  const { data, setData, post, put, delete: destroy, processing, reset } =
    useForm({
      title: '',
      description: '',
    });

  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Lists', href: '/lists' },
  ];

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

  const submit = () => {
    if (editing) {
      put(`/lists/${editing.id}`, {
        onSuccess: () => setOpen(false),
      });
    } else {
      post('/lists', {
        onSuccess: () => setOpen(false),
      });
    }
  };

  const deleteList = (id: number) => {
    if (confirm('Are you sure you want to delete this list?')) {
      destroy(`/lists/${id}`);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Lists" />

      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Lists</h1>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4 mr-2" />
                New List
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editing ? 'Edit List' : 'Create List'}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={data.title}
                    onChange={(e) =>
                      setData('title', e.target.value)
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={data.description}
                    onChange={(e) =>
                      setData('description', e.target.value)
                    }
                  />
                </div>

                <Button
                  onClick={submit}
                  disabled={processing}
                  className="w-full"
                >
                  {editing ? 'Update List' : 'Create List'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* List Grid */}
        {lists.length === 0 ? (
          <p className="text-muted-foreground">
            No lists created yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lists.map((list) => (
              <Card key={list.id}>
                <CardHeader>
                  <CardTitle>{list.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {list.description && (
                    <p className="text-sm text-muted-foreground">
                      {list.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between">
                    <Link
                      href={`/lists/${list.id}`}
                      className="text-sm text-primary underline"
                    >
                      View Tasks
                    </Link>

                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => openEdit(list)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() => deleteList(list.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
