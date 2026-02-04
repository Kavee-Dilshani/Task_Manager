import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';
import { Mail, Lock } from 'lucide-react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}

export default function Login({ status, canResetPassword, canRegister }: LoginProps) {
    return (
        <AuthLayout
            title="Welcome back"
            description="Please enter your details to sign in to your account"
        >
            <Head title="Log in" />

            {/* --- INCREASED WIDTH CONTAINER --- */}
            {/* Added max-w-xl (36rem) or max-w-2xl (42rem) to make the card wider */}
            <div className="mx-auto w-full max-w-md bg-white p-20 sm:p-12 rounded-[2rem] shadow-2xl border border-gray-100 transition-all">
                
                {status && (
                    <div className="mb-6 rounded-xl bg-green-50 p-4 text-center text-sm font-medium text-green-700 border border-green-200">
                        {status}
                    </div>
                )}

                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-6">
                                {/* Email Field */}
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-gray-700 font-bold ml-1">Email address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="name@company.com"
                                            className="pl-12 h-14 rounded-2xl border-gray-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.email} />
                                </div>

                                {/* Password Field */}
                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between ml-1">
                                        <Label htmlFor="password" className="text-gray-700 font-bold">Password</Label>
                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-sm font-bold text-indigo-600 hover:text-indigo-500"
                                                tabIndex={5}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            className="pl-12 h-14 rounded-2xl border-gray-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 text-lg transition-all"
                                        />
                                    </div>
                                    <InputError message={errors.password} />
                                </div>

                                {/* Remember Me */}
                                <div className="flex items-center space-x-3 ml-1">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        className="h-5 w-5 rounded-lg border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <Label htmlFor="remember" className="text-base text-gray-600 cursor-pointer font-medium">
                                        Remember me for 30 days
                                    </Label>
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    className="h-14 w-full rounded-2xl bg-indigo-600 font-black uppercase tracking-widest text-xs text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                                    tabIndex={4}
                                    disabled={processing}
                                >
                                    {processing ? <Spinner className="mr-2" /> : null}
                                    Sign in to Dashboard
                                </Button>
                            </div>

                            {/* Divider */}
                            <div className="relative my-4">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-100"></span>
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-4 text-gray-400 font-bold tracking-[0.2em]">Or secure login with</span>
                                </div>
                            </div>

                            {/* Social Buttons */}
                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" className="rounded-2xl border-gray-200 hover:bg-gray-50 h-12 font-bold transition-all">
                                    Google
                                </Button>
                                <Button variant="outline" className="rounded-2xl border-gray-200 hover:bg-gray-50 h-12 font-bold transition-all">
                                    GitHub
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>

            {canRegister && (
                <div className="mt-10 text-center text-base text-gray-500">
                    Don't have an account?{' '}
                    <TextLink href={register()} className="font-black text-indigo-600 hover:underline" tabIndex={5}>
                        Create an account
                    </TextLink>
                </div>
            )}
        </AuthLayout>
    );
}