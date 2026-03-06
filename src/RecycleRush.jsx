import React, { useState, useEffect } from 'react';
import { Recycle, Trash2, Sprout, GlassWater, Paperclip, Banana, ChevronLeft, RefreshCw } from 'lucide-react';
import { useAuth } from './context/AuthContext.jsx';
import { db } from './firebase/config.js';
import { doc, runTransaction } from 'firebase/firestore';
import { toast } from 'react-hot-toast';

// --- Define Game Data ---

const BINS = [
    { id: 'recycle', name: 'Recycling', icon: Recycle, color: 'blue' },
    { id: 'organic', name: 'Organic', icon: Sprout, color: 'green' },
    { id: 'landfill', name: 'Landfill', icon: Trash2, color: 'gray' },
];
const ALL_GARBAGE_ITEMS = [
    { id: 1, name: 'Plastic Bottle', type: 'recycle', icon: GlassWater },
    { id: 2, name: 'Apple Core', type: 'organic', icon: Banana },
    { id: 3, name: 'Newspaper', type: 'recycle', icon: Paperclip },
    { id: 4, name: 'Styrofoam Cup', type: 'landfill', icon: Trash2 },
    { id: 5, name: 'Glass Jar', type: 'recycle', icon: GlassWater },
    { id: 6, name: 'Banana Peel', type: 'organic', icon: Banana },
    { id: 7, name: 'Aluminum Can', type: 'recycle', icon: Paperclip },
    { id: 8, name: 'Plastic Bag', type: 'landfill', icon: Trash2 },
    { id: 9, name: 'Cardboard Box', type: 'recycle', icon: Paperclip },
    { id: 10, name: 'Leftover Food', type: 'organic', icon: Banana },
    { id: 11, name: 'Used Napkin', type: 'landfill', icon: Trash2 },
    { id: 12, name: 'Soda Can', type: 'recycle', icon: Paperclip },
];
function shuffleArray(array) {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// --- The Game Component ---

export default function RecycleRush({ onBack }) {
    const { user } = useAuth();
    const [gameItems, setGameItems] = useState([]);
    const [currentItemIndex, setCurrentItemIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState({ message: 'Drag the item to the correct bin!', type: 'info' });
    const [gameState, setGameState] = useState('playing'); 
    const [isDragging, setIsDragging] = useState(false);

    const startGame = () => {
        setGameItems(shuffleArray(ALL_GARBAGE_ITEMS).slice(0, 10));
        setCurrentItemIndex(0);
        setScore(0);
        setFeedback({ message: 'Drag the item to the correct bin!', type: 'info' });
        setGameState('playing');
    };

    useEffect(() => {
        startGame();
    }, []);

    const awardPoints = async (finalScore) => {
        if (!user) return;

        const userRef = doc(db, 'users', user.uid);
        toast.success(`Game finished! Adding ${finalScore} points...`);

        try {
            await runTransaction(db, async (transaction) => {
                const userDoc = await transaction.get(userRef);
                if (!userDoc.exists()) {
                    throw "User document does not exist!";
                }
                
                const currentPoints = userDoc.data().points || 0;
                const newPoints = currentPoints + finalScore;
                
                transaction.update(userRef, { points: newPoints });
            });
        } catch (e) {
            console.error("Transaction failed: ", e);
            toast.error("Could not add points. Please try again.");
        }
    };

    const handleDragStart = (e, itemType) => {
        e.dataTransfer.setData('itemType', itemType);
        setIsDragging(true);
        setFeedback({ message: 'Sorting...', type: 'info' });
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, binType) => {
        e.preventDefault();
        setIsDragging(false);
        const itemType = e.dataTransfer.getData('itemType');
        let isCorrect = itemType === binType;

        if (isCorrect) {
            const newScore = score + 10;
            setScore(newScore);
            setFeedback({ message: 'Correct! +10 points', type: 'correct' });

            if (currentItemIndex === gameItems.length - 1) {
                setGameState('finished');
                setFeedback({ message: `Round Complete! Your final score: ${newScore}/${gameItems.length * 10}`, type: 'info' });
                awardPoints(newScore);

            } else {
                setCurrentItemIndex(i => i + 1);
            }
        } else {
            setFeedback({ message: 'Not right! Try again.', type: 'incorrect' });
        }
    };

    const currentItem = gameItems[currentItemIndex];

    const getFeedbackColor = () => {
        if (feedback.type === 'correct') return 'text-green-600';
        if (feedback.type === 'incorrect') return 'text-red-600';
        return 'text-gray-600';
    };

    const getBinClass = (bin) => {
        let classes = 'p-6 rounded-xl text-center flex-1 transition-all duration-200 ';
        if (bin.color === 'blue') classes += 'bg-blue-100 text-blue-700';
        if (bin.color === 'green') classes += 'bg-green-100 text-green-700';
        if (bin.color === 'gray') classes += 'bg-gray-100 text-gray-700';
        
        if (isDragging) {
            classes += ' scale-105 border-2 border-dashed border-gray-400';
        }
        return classes;
    };


    return (
        <div className="p-4 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1 text-gray-500 hover:text-green-700 font-medium"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Back to Games
                </button>
                <h1 className="text-3xl font-bold text-green-800 text-center flex-1">
                    Recycle Rush
                </h1>
            </div>
            <div className="flex justify-around p-4 bg-white rounded-lg shadow-md mb-6">
                <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">{score}</div>
                    <div className="text-sm font-medium text-gray-500">Score</div>
                </div>
                <div className="text-center">
                    <div className="text-2xl font-bold text-gray-700">
                        {Math.min(currentItemIndex + 1, gameItems.length)} / {gameItems.length}
                    </div>
                    <div className="text-sm font-medium text-gray-500">Item</div>
                </div>
            </div>

            <div className={`text-center text-lg font-medium mb-6 ${getFeedbackColor()}`}>
                {feedback.message}
            </div>

            {gameState === 'playing' && currentItem ? (
                <>

                    <div className="flex justify-center mb-10">
                        <div
                            draggable={true}
                            onDragStart={(e) => handleDragStart(e, currentItem.type)}
                            onDragEnd={handleDragEnd}
                            className={`p-6 bg-white rounded-lg shadow-xl border-2 border-gray-300 flex flex-col items-center gap-2 cursor-grab ${isDragging ? 'cursor-grabbing opacity-50' : ''}`}
                        >
                            <currentItem.icon className="w-16 h-16 text-gray-700" />
                            <span className="text-xl font-semibold text-gray-800">{currentItem.name}</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6">
                        {BINS.map((bin) => {
                            const Icon = bin.icon;
                            return (
                                <div
                                    key={bin.id}
                                    onDragOver={handleDragOver}
                                    onDrop={(e) => handleDrop(e, bin.id)}
                                    className={getBinClass(bin)}
                                >
                                    <Icon className="w-12 h-12 mx-auto mb-2" />
                                    <span className="text-lg font-bold">{bin.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                <div className="text-center p-8 bg-white rounded-lg shadow-xl">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">{feedback.message}</h2>
                    <button
                        onClick={startGame}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
                    >
                        <RefreshCw className="w-5 h-5" />
                        Play Again
                    </button>
                </div>
            )}
        </div>
    );
}