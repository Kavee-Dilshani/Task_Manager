import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2, ListTodo, Zap, ShieldCheck } from 'lucide-react'; // Added for professional icons

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome to TaskFlow">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>
            
            <div className="flex min-h-screen flex-col bg-[#FDFDFC] dark:bg-[#0a0a0a] text-[#1b1b18] dark:text-[#EDEDEC]">
                {/* --- NAVIGATION --- */}
                <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md dark:border-[#1a1a1a] dark:bg-black/80">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                                <ListTodo size={18} strokeWidth={3} />
                            </div>
                            <span className="text-xl font-black tracking-tighter">TaskFlow</span>
                        </div>

                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-indigo-700 active:scale-95"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="text-sm font-bold text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                                        Log in
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href={register()}
                                            className="rounded-xl border border-slate-200 bg-white px-5 py-2 text-sm font-bold text-slate-900 transition-all hover:bg-slate-50 active:scale-95 shadow-sm"
                                        >
                                            Get Started
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* --- HERO SECTION --- */}
                <main className="mt-16 flex grow flex-col items-center justify-center px-6 py-20 lg:py-32">
                    <div className="mx-auto max-w-4xl text-center">
                        <div className="mb-6 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-indigo-600 dark:bg-indigo-950/30">
                            🚀 Productivity Redefined
                        </div>
                        <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-7xl dark:text-white">
                            Organize your tasks, <br />
                            <span className="text-indigo-600">master your time.</span>
                        </h1>
                        <p className="mx-auto mb-10 max-w-2xl text-lg font-medium text-slate-500 lg:text-xl dark:text-slate-400">
                            The simple, beautiful way to manage your personal and professional lists. 
                            Stay focused on what matters and never miss a deadline again.
                        </p>

                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link
                                href={auth.user ? dashboard() : register()}
                                className="w-full rounded-2xl bg-indigo-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95 sm:w-auto"
                            >
                                Start for Free
                            </Link>
                            <Link
                                href="#features"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-8 py-4 text-lg font-black text-slate-700 transition-all hover:bg-slate-50 sm:w-auto dark:border-slate-800 dark:bg-black dark:text-slate-200"
                            >
                                View Features
                            </Link>
                        </div>
                    </div>

                    {/* --- FEATURE GRID --- */}
                    <div id="features" className="mt-32 grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
                        <FeatureCard 
                            icon={<Zap className="text-amber-500" />} 
                            title="Lightning Fast" 
                            desc="Optimized for speed. Create lists and tasks in milliseconds."
                        />
                        <FeatureCard 
                            icon={<CheckCircle2 className="text-emerald-500" />} 
                            title="Track Progress" 
                            desc="Real-time statistics to keep you motivated and productive."
                        />
                        <FeatureCard 
                            icon={<ShieldCheck className="text-indigo-500" />} 
                            title="Secure Data" 
                            desc="Your information is private and encrypted at all times."
                        />
                    </div>
                </main>

                <footer className="border-t border-slate-100 py-10 text-center text-sm font-medium text-slate-400 dark:border-[#1a1a1a]">
                    © 2026 TaskFlow Manager. Built for efficiency.
                </footer>
            </div>
        </>
    );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="group rounded-[2rem] border border-slate-100 bg-white p-8 transition-all hover:shadow-2xl hover:shadow-slate-200/50 dark:border-[#1a1a1a] dark:bg-[#0d0d0d] dark:hover:shadow-none">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-900 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="mb-2 text-xl font-black text-slate-900 dark:text-white">{title}</h3>
            <p className="leading-relaxed text-slate-500 dark:text-slate-400">{desc}</p>
        </div>
    );
}