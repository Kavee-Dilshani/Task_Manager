import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid, FolderKanban, ListTodo, CheckSquare, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'My Lists',
        href: '/lists',
        icon: FolderKanban,
    },
    {
        title: 'Task View',
        href: '/tasks',
        icon: ListTodo,
    },
];

export function AppSidebar() {
    const { url } = usePage();
    const [isDark, setIsDark] = useState(false);

    // Initialize theme on load
    useEffect(() => {
        const theme = localStorage.getItem('theme');
        if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDark(true);
        }
    };

    return (
        <Sidebar collapsible="icon" variant="inset" className="border-r border-slate-100 dark:border-slate-800">
            <SidebarHeader className="py-6">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className="hover:bg-transparent">
                            <Link href={dashboard()} prefetch className="flex items-center gap-3 group">
                                <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 transition-transform group-hover:scale-110 duration-300">
                                    <CheckSquare className="size-6 stroke-[3px]" />
                                </div>
                                <div className="grid flex-1 text-left leading-tight">
                                    <span className="truncate font-black text-slate-900 dark:text-white uppercase tracking-tighter text-lg">
                                        TaskFlow
                                    </span>
                                    <span className="truncate text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] -mt-1">
                                        Productivity
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-3 flex flex-col justify-between h-full">
                <div className="space-y-1">
                    {mainNavItems.map((item) => {
                        const isActive = url.startsWith(item.href);
                        return (
                            <SidebarMenuItem key={item.title} className="list-none">
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    className={`
                                        w-full mb-1 h-12 rounded-xl transition-all duration-200 px-4
                                        ${isActive 
                                            ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm shadow-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400' 
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900'
                                        }
                                    `}
                                >
                                    <Link href={item.href} className="flex items-center gap-3">
                                        <item.icon className={`size-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                                        <span className="text-sm tracking-tight">{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    })}
                </div>

                {/* --- MODERN DARK MODE TOGGLE --- */}
                <div className="px-2 pb-4 mt-auto">
                    <button 
                        onClick={toggleTheme}
                        className="flex items-center justify-between w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 transition-all hover:border-indigo-200 group"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-amber-500/10 text-amber-500'}`}>
                                {isDark ? <Moon size={16} /> : <Sun size={16} />}
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 group-hover:text-indigo-500">
                                {isDark ? 'Dark Mode' : 'Light Mode'}
                            </span>
                        </div>
                        
                        {/* Visual Switcher Toggle */}
                        <div className="relative w-10 h-5 bg-slate-200 dark:bg-slate-700 rounded-full p-1 transition-colors">
                            <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-300 ${isDark ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                    </button>
                </div>
            </SidebarContent>

            <SidebarFooter className="p-4 border-t border-slate-50 dark:border-slate-900">
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-1">
                    <NavUser />
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}