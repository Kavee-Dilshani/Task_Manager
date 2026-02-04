import { Head, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { User, Mail, Save, ShieldCheck } from 'lucide-react';

export default function Profile() {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Settings', href: '/settings/profile' },
    ];

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch('/profile'); // Ensure your web.php has a PATCH route for /profile
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile Settings" />

            <div className="max-w-[1200px] mx-auto p-4 sm:p-8 space-y-8">
                {/* --- HEADER --- */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Profile Settings</h1>
                        <p className="text-slate-500 mt-1 font-medium text-lg">Update your account information and email address.</p>
                    </div>
                    <div className="bg-indigo-50 p-3 rounded-2xl">
                        <User className="h-8 w-8 text-indigo-600" />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* --- LEFT SIDE: INFO --- */}
                    <div className="lg:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                            <h2 className="text-lg font-black text-slate-800 mb-2">Public Profile</h2>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                This information will be used across the application. Ensure your email is valid to receive task notifications.
                            </p>
                        </div>
                        <div className="bg-indigo-600 p-6 rounded-[2rem] text-white shadow-lg shadow-indigo-100">
                            <ShieldCheck className="h-6 w-6 mb-3 opacity-80" />
                            <h3 className="font-bold mb-1">Security Tip</h3>
                            <p className="text-xs text-indigo-100 leading-relaxed font-medium">
                                Use a strong password and enable two-factor authentication if available to keep your tasks secure.
                            </p>
                        </div>
                    </div>

                    {/* --- RIGHT SIDE: FORM --- */}
                    <div className="lg:col-span-2">
                        <form onSubmit={submit} className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 space-y-8">
                            
                            {/* Name Field */}
                            <div className="space-y-3">
                                <Label htmlFor="name" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</Label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-5 w-5" />
                                    <Input
                                        id="name"
                                        className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 font-bold text-slate-700 transition-all"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        autoComplete="name"
                                    />
                                </div>
                                <InputError message={errors.name} />
                            </div>

                            {/* Email Field */}
                            <div className="space-y-3">
                                <Label htmlFor="email" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-5 w-5" />
                                    <Input
                                        id="email"
                                        type="email"
                                        className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 font-bold text-slate-700 transition-all"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        autoComplete="username"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <div className="flex items-center gap-4 pt-4 border-t border-slate-50 mt-10">
                                <Button
                                    disabled={processing}
                                    className="h-14 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-95"
                                >
                                    <Save className="h-4 w-4 mr-2" />
                                    Save Changes
                                </Button>

                                {recentlySuccessful && (
                                    <p className="text-sm font-bold text-emerald-500 animate-in fade-in slide-in-from-left-2">
                                        Saved successfully.
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}