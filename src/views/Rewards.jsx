import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { Recycle, Droplet, Sun, Globe, Sprout, Users, Leaf } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';

export default function Rewards() {

    const allBadges = [
        { 
            name: 'Recycle Rookie', 
            icon: Recycle, 
            desc: 'Complete the Waste module.',
            req: { type: 'module', title: 'Waste' }
        },
        { 
            name: 'Water Warrior', 
            icon: Droplet, 
            desc: 'Complete the Water module.',
            req: { type: 'module', title: 'Water' }
        },
        { 
            name: 'Energy Saver', 
            icon: Sun, 
            desc: 'Complete the Energy module.',
            req: { type: 'module', title: 'Energy' }
        },
        { 
            name: 'ClimateAction', 
            icon: Globe, 
            desc: 'Complete the Climate module.',
            req: { type: 'module', title: 'Climate' }
        },
         {
            name: 'Community Hero',
            icon: Users,
            desc: 'Complete the "Community Clean-Up" challenge.',
            req: { type: 'challenge', title: 'Community Clean-Up' }
        },
        { 
            name: 'Tree Planter', 
            icon: Sprout, 
            desc: 'Complete "Plant 3 Trees" challenge.',
            req: { type: 'challenge', title: 'Plant 3 Trees' }
        },
        { 
            name: 'Eco-Expert', 
            icon: Leaf, 
            desc: 'Complete all modules.',
            req: { type: 'all_modules' }
        },
    ];
    
    const { userData } = useAuth();
    const [loading, setLoading] = useState(true);
    const [modules, setModules] = useState([]);
    const [challenges, setChallenges] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const modulesQuery = await getDocs(collection(db, 'modules'));
                const modulesData = modulesQuery.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setModules(modulesData);

                const challengesQuery = await getDocs(collection(db, 'challenges'));
                const challengesData = challengesQuery.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setChallenges(challengesData);

            } catch (error) {
                console.error("Error fetching data for rewards:", error);
                toast.error("Could not load reward data.");
            }
            setLoading(false);
        };
        
        fetchData();
    }, []);

    const completedModuleIds = new Set(userData?.completedModules || []);
    const completedChallengeIds = new Set(userData?.completedChallenges || []);

    const earnedModuleDocs = modules.filter(m => completedModuleIds.has(m.id));
    const earnedChallengeDocs = challenges.filter(c => completedChallengeIds.has(c.id));

    const checkBadgeEarned = (badge) => {
        const req = badge.req;
        if (req.type === 'module') {
            return earnedModuleDocs.some(m => m.title.includes(req.title));
        }
        if (req.type === 'challenge') {
            return earnedChallengeDocs.some(c => c.title.includes(req.title));
        }
        if (req.type === 'all_modules') {
            return modules.length > 0 && earnedModuleDocs.length === modules.length;
        }
        return false;
    };

    if (loading) return <LoadingScreen message="Loading Rewards..." />;

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Your Rewards & Badges</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {allBadges.map((badge, index) => {
                    const isEarned = checkBadgeEarned(badge);
                    const Icon = badge.icon;
                    return (
                        <div 
                            key={index}
                            className={`p-6 bg-white rounded-lg shadow-lg border text-center transition-all ${
                                isEarned ? 'opacity-100 border-green-300' : 'opacity-50 border-gray-200'
                            }`}
                        >
                            <Icon className={`w-20 h-20 mx-auto mb-4 ${isEarned ? 'text-green-600' : 'text-gray-400'}`} />
                            <h3 className="text-lg font-semibold text-gray-800">{badge.name}</h3>
                            <p className="text-sm text-gray-500">{badge.desc}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}