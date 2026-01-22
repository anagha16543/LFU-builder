import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ title = "Clarity" }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-[#0B1020]/80 backdrop-blur-xl border-b border-[#5B4B8A]/40 px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-violet cursor-pointer" onClick={() => navigate('/dashboard')}>
                {title}
            </h1>
            <div className="flex items-center gap-4">
                <span className="text-[#E5E7EB]/70">Welcome, {user?.name || 'User'}</span>
                <button onClick={handleLogout} className="text-[#E5E7EB]/60 hover:text-[#E5E7EB] flex items-center gap-2">
                    <LogOut size={20} />
                    <span className="hidden md:inline">Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
