import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import LoadingScreen from '../components/LoadingScreen';

export default function Leaderboards() {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(); 

    useEffect(() => {
        const q = query(
            collection(db, 'users'), 
            orderBy('points', 'desc'), 
            limit(20)
        );
        
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const usersData = [];
            querySnapshot.forEach((doc) => {
                usersData.push({ id: doc.id, ...doc.data() });
            });
            setLeaderboard(usersData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) return <LoadingScreen message="Fetching Leaderboard..." />;

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Leaderboard</h1>
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-4 text-left font-semibold text-gray-600">Rank</th>
                            <th className="p-4 text-left font-semibold text-gray-600">Name</th>
                            <th className="p-4 text-left font-semibold text-gray-600">School</th>
                            <th className="p-4 text-left font-semibold text-gray-600">Points</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboard.map((player, index) => (
                            <tr 
                                key={player.id} 
                                className={`border-t border-gray-200 ${
                                    player.id === user.uid ? 'bg-green-100 font-bold' : 'hover:bg-gray-50'
                                }`}
                            >
                                <td className="p-4 w-16 text-lg font-medium text-gray-700">{index + 1}</td>
                                <td className="p-4 text-gray-800">{player.name}</td>
                                <td className="p-4 text-gray-600">{player.school}</td>
                                <td className="p-4 text-green-700 font-bold text-lg">{player.points}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}