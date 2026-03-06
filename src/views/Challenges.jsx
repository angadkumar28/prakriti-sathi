import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, onSnapshot, collection, query, orderBy, runTransaction, getDoc } from 'firebase/firestore';
import LoadingScreen from '../components/LoadingScreen';
import Modal from '../components/Modal';
import ChallengeItem from '../components/ChallengeItem';
import ChallengeModalContent from '../components/ChallengeModalContent';

export default function Challenges() {
    const [challenges, setChallenges] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, userData } = useAuth();
    const [selectedChallenge, setSelectedChallenge] = useState(null);

    useEffect(() => {
        const q = query(collection(db, 'challenges'), orderBy('title'));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const challengesData = [];
            querySnapshot.forEach((doc) => {
                challengesData.push({ id: doc.id, ...doc.data() });
            });
            setChallenges(challengesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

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

    if (loading) return <LoadingScreen message="Loading Challenges..." />;

    const completedChallenges = userData?.completedChallenges || [];

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Eco Challenges</h1>
            <div className="space-y-4">
                {challenges.map(challenge => (
                    <ChallengeItem
                        key={challenge.id}
                        challenge={challenge}
                        isCompleted={completedChallenges.includes(challenge.id)}
                        onSelect={() => setSelectedChallenge(challenge)}
                    />
                ))}
            </div>

            {selectedChallenge && (
                <Modal onClose={() => setSelectedChallenge(null)}>
                    <ChallengeModalContent 
                        challenge={selectedChallenge} 
                        isCompleted={completedChallenges.includes(selectedChallenge.id)}
                        onComplete={handleCompleteChallenge}
                    />
                </Modal>
            )}
        </div>
    );
}