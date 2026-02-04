import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { login } from '@/routes';
import { store } from '@/routes/register';
import { Form, Head } from '@inertiajs/react';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

export default function Register() {
    return (
        <AuthLayout
            title="Join TaskFlow"
            description="Create your account to start organizing your tasks today"
        >
            <Head title="Register" />

            {/* --- WIDER REGISTRATION CARD --- */}
            <div className="mx-auto w-full max-w-xl bg-white dark:bg-card p-8 sm:p-12 rounded-[2.5rem] shadow-2xl dark:shadow-none border border-border transition-all">
                <Form
                    {...store.form()}
                    resetOnSuccess={['password', 'password_confirmation']}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-6">
                                {/* Name Field */}
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="text-foreground font-bold ml-1">Full Name</Label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="name"
                                            placeholder="John Doe"
                                            className="pl-12 h-14 rounded-2xl border-border bg-muted/20 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.name} className="mt-1 ml-1 font-medium" />
                                </div>

                                {/* Email Field */}
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-foreground font-bold ml-1">Email address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            tabIndex={2}
                                            autoComplete="email"
                                            placeholder="email@example.com"
                                            className="pl-12 h-14 rounded-2xl border-border bg-muted/20 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-1 ml-1 font-medium" />
                                </div>

                                {/* Password Field */}
                                <div className="grid gap-2">
                                    <Label htmlFor="password" title="Password" className="text-foreground font-bold ml-1">Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={3}
                                            autoComplete="new-password"
                                            placeholder="Minimum 8 characters"
                                            className="pl-12 h-14 rounded-2xl border-border bg-muted/20 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.password} className="mt-1 ml-1 font-medium" />
                                </div>

                                {/* Confirm Password Field */}
                                <div className="grid gap-2">
                                    <Label htmlFor="password_confirmation" className="text-foreground font-bold ml-1">Confirm Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="password_confirmation"
                                            type="password"
                                            name="password_confirmation"
                                            required
                                            tabIndex={4}
                                            autoComplete="new-password"
                                            placeholder="Repeat password"
                                            className="pl-12 h-14 rounded-2xl border-border bg-muted/20 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.password_confirmation} className="mt-1 ml-1 font-medium" />
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    className="h-14 w-full rounded-2xl bg-indigo-600 font-black uppercase tracking-[0.2em] text-xs text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50 mt-2"
                                    tabIndex={5}
                                    disabled={processing}
                                    data-test="register-user-button"
                                >
                                    {processing ? <Spinner className="mr-2 h-4 w-4" /> : <UserPlus className="mr-2 h-4 w-4" />}
                                    Create My Account
                                </Button>
                            </div>

                            <div className="text-center text-base text-muted-foreground mt-2">
                                Already have an account?{' '}
                                <TextLink href={login()} className="font-black text-indigo-600 hover:underline" tabIndex={6}>
                                    Log in
                                </TextLink>
                            </div>
                        </>
                    )}
                </Form>
            </div>

            <div className="mt-8 text-center text-xs text-muted-foreground/60 px-8">
                By creating an account, you agree to our Terms of Service and Privacy Policy.
            </div>
        </AuthLayout>
    );
}