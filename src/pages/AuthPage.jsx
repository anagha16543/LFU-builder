import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Building2, Briefcase, Mail, Lock } from 'lucide-react';

import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const AuthPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);

    const initialMode = searchParams.get('mode') === 'signup';
    const [isSignup, setIsSignup] = useState(initialMode);

    useEffect(() => {
        setIsSignup(searchParams.get('mode') === 'signup');
    }, [searchParams]);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        organization: '',
        role: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate network delay for "alive" feel
        await new Promise(resolve => setTimeout(resolve, 800));

        const userData = isSignup ? formData : { ...formData, name: formData.email.split('@')[0] };
        login(userData);

        if (isSignup) {
            // User requested to skip role selection and go straight to creating a program
            navigate('/program/new');
        } else {
            // Validating if we should always go to new program or dashboard
            // "After login direct to the start a new program" -> enforcing this
            navigate('/program/new');
        }
    };

    const handleQuickLogin = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 600));
        const userData = { email: 'demo@lfastudio.com', name: 'Demo User', role: 'Program' };
        login(userData);
        navigate('/dashboard');
    };

    return (
        <PageTransition className="min-h-screen flex items-center justify-center p-4 relative font-sans text-text-primary">
            <AmbientBackground clarity={0.2} />

            <GlassCard className="w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </h2>
                    <p className="text-text-secondary mt-2 text-sm">
                        {isSignup ? 'Join the community of impact designers.' : 'Enter your credentials to access the studio.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {isSignup && (
                        <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                            <Input
                                type="text"
                                placeholder="Full Name"
                                StartIcon={User}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <Input
                                type="text"
                                placeholder="Organization"
                                StartIcon={Building2}
                                value={formData.organization}
                                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                                required
                            />
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-accent-cyan transition-colors">
                                    <Briefcase size={18} />
                                </div>
                                <select
                                    className="w-full bg-background-charcoal/50 border border-white/10 rounded-xl px-4 py-3 pl-10 text-text-primary outline-none focus:border-accent-cyan/50 focus:bg-background-charcoal transition-all appearance-none cursor-pointer"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    required
                                >
                                    <option value="" className="bg-background-charcoal text-gray-400">Select Role</option>
                                    <option value="Program" className="bg-background-charcoal">Program Team</option>
                                    <option value="M&E" className="bg-background-charcoal">M&E / Research</option>
                                    <option value="Leadership" className="bg-background-charcoal">Leadership</option>
                                </select>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        <Input
                            type="email"
                            placeholder="Email Address"
                            StartIcon={Mail}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                        <Input
                            type="password"
                            placeholder="Password"
                            StartIcon={Lock}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    <div className="pt-2 space-y-3">
                        <Button
                            type="submit"
                            className="w-full"
                            isLoading={loading}
                        >
                            {isSignup ? 'Create Account' : 'Sign In'}
                        </Button>

                        {!isSignup && (
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleQuickLogin}
                                className="w-full"
                                disabled={loading}
                            >
                                Quick Demo Login
                            </Button>
                        )}
                    </div>
                </form>

                <div className="mt-6 text-center">
                    <button
                        type="button"
                        onClick={() => {
                            setIsSignup(!isSignup);
                            navigate(`/auth?mode=${!isSignup ? 'signup' : 'login'}`);
                        }}
                        className="text-accent-cyan hover:text-accent-cyan/80 text-sm font-medium transition-colors hover:underline underline-offset-4"
                    >
                        {isSignup ? 'Already have an account? Sign in' : 'Need an account? Create one'}
                    </button>
                </div>
            </GlassCard>
        </PageTransition>
    );
};

export default AuthPage;
