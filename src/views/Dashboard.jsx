import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, onSnapshot, getDoc, getDocs, collection, query, limit, runTransaction } from 'firebase/firestore';
import { Sprout, BookOpen, Target } from 'lucide-react';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';
import ChallengeModalContent from '../components/ChallengeModalContent';

export default function Dashboard() {
    const { userData, user } = useAuth();
    const [stats, setStats] = useState({ modules: 0, challenges: 0 });
    const [activeChallenge, setActiveChallenge] = useState(null);
    const [selectedChallenge, setSelectedChallenge] = useState(null);

    const handleCompleteChallenge = async (challengeId) => {
        if (!user) return;
        const userRef = doc(db, 'users', user.uid);
        
        alert("Photo 'uploaded' successfully! (This is a mock upload). Awarding points.");

        try {
            await runTransaction(db, async (transaction) => {
                const userDoc = await transaction.get(userRef);
                if (!userDoc.exists()) throw "User document does not exist!";
                
                const challengeDoc = await transaction.get(doc(db, 'challenges', challengeId));
                if (!challengeDoc.exists()) throw "Challenge document does not exist!";

                const newPoints = (userDoc.data().points || 0) + challengeDoc.data().points;
                const completedChallenges = userDoc.data().completedChallenges || [];
                
                if (!completedChallenges.includes(challengeId)) {
                    transaction.update(userRef, { 
                        points: newPoints,
                        completedChallenges: [...completedChallenges, challengeId]
                    });
                }
            });
            setSelectedChallenge(null);
            
        } catch (e) {
            console.error("Transaction failed: ", e);
        }
    };


    useEffect(() => {
        if (!user) return;

        const unsubStats = onSnapshot(doc(db, 'users', user.uid), (doc) => {
            const data = doc.data();
            if (data) {
                setStats({
                    modules: data.completedModules?.length || 0,
                    challenges: data.completedChallenges?.length || 0,
                });
            }
        });
        
        const fetchActiveChallenge = async () => {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            const completedIds = userDoc.data()?.completedChallenges || [];
            
            const challengesCol = collection(db, 'challenges');
            const q = query(challengesCol, limit(5));
            const querySnapshot = await getDocs(q);
            
            let foundChallenge = null;
            querySnapshot.forEach((doc) => {
                if (!foundChallenge && !completedIds.includes(doc.id)) {
                    foundChallenge = { id: doc.id, ...doc.data() };
                }
            });
            setActiveChallenge(foundChallenge);
        };
        
        fetchActiveChallenge();

        return () => unsubStats();
    }, [user]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-2">Welcome, {userData?.name || 'Eco Warrior'}!</h1>
            <p className="text-lg text-gray-600 mb-8">Ready to make a difference today?</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard icon={Sprout} title="Your Eco Points" value={userData?.points || 0} color="green" />
                <StatCard icon={BookOpen} title="Modules Completed" value={stats.modules} color="blue" />
                <StatCard icon={Target} title="Challenges Done" value={stats.challenges} color="yellow" />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Next Challenge</h2>
            
            {activeChallenge ? (
                <button 
                    onClick={() => setSelectedChallenge(activeChallenge)}
                    className="p-6 bg-white rounded-lg shadow-lg border border-gray-200 text-left w-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                    <h3 className="text-xl font-semibold text-green-700">{activeChallenge.title}</h3>
                    <p className="text-gray-600 my-2">{activeChallenge.description}</p>
                    <div className="font-medium text-yellow-600 flex items-center gap-1">
                        <Sprout className="w-5 h-5" /> {activeChallenge.points} Points
                    </div>
                </button>
            ) : (
                <p className="text-gray-600">You've completed all available challenges. Great job!</p>
            )}

            {selectedChallenge && (
                <Modal onClose={() => setSelectedChallenge(null)}>
                    <ChallengeModalContent 
                        challenge={selectedChallenge} 
                        isCompleted={userData?.completedChallenges?.includes(selectedChallenge.id) || false}
                        onComplete={handleCompleteChallenge}
                    />
                </Modal>
            )}
            
        </div>
    );
}