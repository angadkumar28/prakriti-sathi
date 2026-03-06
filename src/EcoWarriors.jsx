import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoadingScreen from './components/LoadingScreen';
import LoginScreen from './views/LoginScreen';
import AppShell from './views/AppShell';
import LandingPage from './LandingPage.jsx';

export default function App() {
    return (
        <AuthProvider>
            <EcoWarriorsApp />
            <Toaster />
        </AuthProvider>
    );
}

function EcoWarriorsApp() {
    const { user, loading } = useAuth();
    const [currentView, setCurrentView] = useState('landing'); 

    useEffect(() => {
        if (!user) {
            setCurrentView('landing');
        }
    }, [user]);

    if (loading) {
        return <LoadingScreen message="Initializing App..." />;
    }

    return (
        <div className="font-sans text-gray-800">
            {user ? (
                <AppShell />
            ) : currentView === 'landing' ? (
                <LandingPage onNavigateToAuth={() => setCurrentView('auth')} />
            ) : (
                <LoginScreen />
            )}
        </div>
    );
}