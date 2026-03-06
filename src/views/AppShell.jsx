import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { toast } from 'react-hot-toast';
import { Users, X } from 'lucide-react';
import CommunityGallery from './CommunityGallery.jsx';
import { Home, BookOpen, Target, BarChart3, Trophy, LogOut, Sprout, Gamepad2, Menu, CheckSquare } from 'lucide-react';

import Dashboard from './Dashboard';
import Modules from './Modules';
import Challenges from './Challenges';
import Leaderboards from './Leaderboards';
import Rewards from './Rewards';
import Profile from '../Profile.jsx';
import EcoGames from '../EcoGames.jsx';
import EcoQuizzes from '../EcoQuizzes.jsx';


export default function AppShell() {
    const [view, setView] = useState('dashboard');
    const { userData } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleSignOut = async () => {
        toast.success("Heading out? Remember to be an EcoChamp in the real world! 🌎", {
            duration: 2500, 
        });

        setTimeout(async () => {
            try {
                await signOut(auth);
            } catch (error) {
                console.error("Error signing out:", error);
                toast.error("Failed to log out.");
            }
        }, 2000);
    };

    const renderView = () => {
        switch (view) {
            case 'dashboard': return <Dashboard />;
            case 'modules': return <Modules />;
            case 'quizzes': return <EcoQuizzes />;
            case 'community': return <CommunityGallery />;
            case 'challenges': return <Challenges />;
            case 'games': return <EcoGames />;
            case 'leaderboards': return <Leaderboards />;
            case 'rewards': return <Rewards />;
            case 'profile': return <Profile />;
            default: return <Dashboard />;
        }
    };
    
    const navItems = [
        { id: 'dashboard', name: 'Dashboard', icon: Home },
        { id: 'modules', name: 'Modules', icon: BookOpen },
        { id: 'quizzes', name: 'Quizzes', icon: CheckSquare },
        { id: 'community', name: 'Community', icon: Users },
        { id: 'challenges', name: 'Challenges', icon: Target },
        { id: 'games', name: 'Games', icon: Gamepad2 },
        { id: 'leaderboards', name: 'Leaderboards', icon: BarChart3 },
        { id: 'rewards', name: 'Rewards', icon: Trophy },
    ];

    const SidebarNavigation = () => (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 p-4 border-b border-gray-200">
                <img src="/logo.jpg" alt="PrakritiSathi logo" className="w-8 h-8" />
                <span className="text-2xl font-bold text-green-800">PrakritiSathi</span>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => {
                            setView(item.id);
                            setIsSidebarOpen(false);
                        }}
                        className={`flex items-center w-full px-4 py-3 font-medium rounded-lg transition-colors
                            ${item.id === view
                                ? 'bg-green-600 text-white shadow-sm'
                                : 'text-gray-600 hover:bg-green-100 hover:text-green-700'
                            }`}
                    >
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.name}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-200">
                <button
                    onClick={() => {
                        setView('profile');
                        setIsSidebarOpen(false);
                    }}
                    className="flex items-center w-full gap-2 p-2 rounded-lg hover:bg-gray-100 mb-2"
                >
                    <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-base">
                        {userData?.name ? userData.name[0].toUpperCase() : 'E'}
                    </div>
                    <div className="flex-1 text-left">
                        <span className="font-semibold text-gray-800 truncate block">{userData?.name || 'Eco Warrior'}</span>
                        <div className="text-sm text-green-700 font-medium flex items-center gap-1">
                            <Sprout className="w-4 h-4" />
                            <span>{userData?.points || 0} Points</span>
                        </div>
                    </div>
                </button>
                <button
                    onClick={handleSignOut}
                    className="flex items-center w-full px-4 py-3 font-medium text-gray-600 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-green-50/50 flex">
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-black/50"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}
            <aside 
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
                            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <SidebarNavigation />
            </aside>

            <div className="flex-1 flex flex-col">
                <header className="bg-white text-green-800 py-3 px-4 shadow-md z-10 border-b border-gray-200 flex items-center sticky top-0">
                    <button 
                        onClick={() => setIsSidebarOpen(true)} 
                        className="text-green-800"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <h1 className="text-xl font-semibold text-gray-800 ml-3">
                        {navItems.find(item => item.id === view)?.name || 'Dashboard'}
                    </h1>
                </header>
                <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
                    {renderView()}
                </main>
            </div>
        </div>
    );
}