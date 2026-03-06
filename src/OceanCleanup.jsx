import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Play, Fish, RotateCw, Timer, Waves, Sparkles, Trash2, User, Turtle } from 'lucide-react';

// --- Game Constants ---
const GAME_TIME = 30;
const PLAYER_SPEED = 20;
const GAME_AREA_WIDTH = 500;
const GAME_AREA_HEIGHT = 400;
const ITEM_TYPES = {
    TRASH: 'trash',
    FISH: 'fish',
    TURTLE: 'turtle'
};

const ITEM_ICONS = {
    [ITEM_TYPES.TRASH]: <Trash2 className="w-6 h-6 text-gray-500" />,
    [ITEM_TYPES.FISH]: <Fish className="w-6 h-6 text-blue-400" />,
    [ITEM_TYPES.TURTLE]: <Turtle className="w-6 h-6 text-green-400" />
};

const ITEM_POINTS = {
    [ITEM_TYPES.TRASH]: 10,
    [ITEM_TYPES.FISH]: -5,
    [ITEM_TYPES.TURTLE]: -5
};

const CONSERVATION_TIPS = [
    "Reduce, Reuse, Recycle! It's the most effective way to cut down on ocean plastic.",
    "Avoid single-use plastics like straws, bags, and cutlery whenever possible.",
    "Participate in local beach or river cleanups to stop trash before it reaches the sea.",
    "Properly dispose of fishing lines and nets so they don't entangle marine life.",
    "Support organizations dedicated to marine conservation and ocean cleanup.",
    "Choose reusable water bottles and coffee cups to reduce plastic waste."
];

export default function OceanCleanup({ onBack }) {
    const [gameState, setGameState] = useState('start');
    const [finalScore, setFinalScore] = useState(0);
    const handleGameEnd = (score) => {
        setFinalScore(score);
        setGameState('ended');
    };
    const startGame = () => {
        setFinalScore(0);
        setGameState('playing');
    };

    return (
        <div className="p-4 md:p-8 max-w-3xl mx-auto">
            <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 mb-4 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Games
            </button>

            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 relative min-h-[500px] flex items-center justify-center">
                {gameState === 'start' && (
                    <StartScreen onStart={startGame} />
                )}
                {gameState === 'playing' && (
                    <GameArea onGameEnd={handleGameEnd} />
                )}
                {gameState === 'ended' && (
                    <EndScreen score={finalScore} onRestart={startGame} />
                )}
            </div>
        </div>
    );
}

function StartScreen({ onStart }) {
    return (
        <div className="text-center">
            <Waves className="w-24 h-24 text-blue-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Ocean Cleanup</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Control the diver to clean the ocean! Collect trash but avoid the marine life.
            </p>
            <div className="space-y-4 mb-8 text-left max-w-sm mx-auto">
                <h3 className="text-xl font-semibold text-gray-700">Rules:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Use <span className="font-mono bg-gray-200 px-2 py-1 rounded">Arrow Keys</span> or <span className="font-mono bg-gray-200 px-2 py-1 rounded">W,A,S,D</span> to move.</li>
                    <li><Trash2 className="w-5 h-5 inline-block text-green-600" /> Collect trash for <span className="font-bold text-green-600">+10 points</span>.</li> {/* <-- FIXED: Changed from 'Bottle' */}
                    <li><Fish className="w-5 h-5 inline-block text-red-600" /> Avoid fish/turtles for <span className="font-bold text-red-600">-5 points</span>.</li>
                    <li>Clean as much as you can in {GAME_TIME} seconds!</li>
                </ul>
            </div>
            <button
                onClick={onStart}
                className="w-full max-w-xs flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
            >
                <Play className="w-5 h-5" />
                Start Game
            </button>
        </div>
    );
}

function EndScreen({ score, onRestart }) {
    const [tip] = useState(CONSERVATION_TIPS[Math.floor(Math.random() * CONSERVATION_TIPS.length)]);

    return (
        <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Time's Up!</h2>
            <p className="text-lg text-gray-600 mb-4">You did a great job cleaning the ocean.</p>
            <div className="text-5xl font-bold text-blue-600 mb-6">{score} <span className="text-3xl">Points</span></div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-8">
                <h4 className="font-semibold text-blue-800 mb-2">Conservation Tip:</h4>
                <p className="text-blue-700">{tip}</p>
            </div>

            <button
                onClick={onRestart}
                className="w-full max-w-xs flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
            >
                <RotateCw className="w-5 h-5" />
                Play Again
            </button>
        </div>
    );
}

function GameArea({ onGameEnd }) {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_TIME);
    const [playerPos, setPlayerPos] = useState({ x: 230, y: 180 });
    const [items, setItems] = useState([]);
    const timerRef = useRef(null);
    const itemSpawnerRef = useRef(null);

    // --- Game Timer ---
    useEffect(() => {
        timerRef.current = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timerRef.current);
                    clearInterval(itemSpawnerRef.current);
                    onGameEnd(score);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [onGameEnd, score]);

    // --- Item Spawner ---
    useEffect(() => {
        for (let i = 0; i < 5; i++) spawnItem();
        itemSpawnerRef.current = setInterval(spawnItem, 1500);
        return () => clearInterval(itemSpawnerRef.current);
    }, []);

    // Function to create a new item
    const spawnItem = () => {
        const typeRoll = Math.random();
        let type;
        if (typeRoll < 0.6) type = ITEM_TYPES.TRASH;
        else if (typeRoll < 0.8) type = ITEM_TYPES.FISH;
        else type = ITEM_TYPES.TURTLE;

        const newItem = {
            id: Math.random(),
            type: type,
            x: Math.random() * (GAME_AREA_WIDTH - 30),
            y: Math.random() * (GAME_AREA_HEIGHT - 30)
        };
        setItems(prevItems => [...prevItems.slice(-15), newItem]);
    };

    // --- Player Movement & Collision ---
    const movePlayer = useCallback((dx, dy) => {
        setPlayerPos(prevPos => {
            const newPos = {
                x: Math.max(0, Math.min(prevPos.x + dx, GAME_AREA_WIDTH - 24)),
                y: Math.max(0, Math.min(prevPos.y + dy, GAME_AREA_HEIGHT - 24))
            };
            let newScore = score;
            const remainingItems = [];
            items.forEach(item => {
                const hit = 
                    newPos.x < item.x + 24 &&
                    newPos.x + 24 > item.x &&
                    newPos.y < item.y + 24 &&
                    newPos.y + 24 > item.y;
                
                if (hit) {
                    newScore += ITEM_POINTS[item.type];
                } else {
                    remainingItems.push(item);
                }
            });

            if (newScore !== score) setScore(newScore);
            if (remainingItems.length !== items.length) setItems(remainingItems);

            return newPos;
        });
    }, [items, score]);

    // --- Keyboard Listener ---
    useEffect(() => {
        const handleKeyDown = (e) => {
            e.preventDefault();
            switch (e.key) {
                case 'ArrowUp':
                case 'w':
                    movePlayer(0, -PLAYER_SPEED);
                    break;
                case 'ArrowDown':
                case 's':
                    movePlayer(0, PLAYER_SPEED);
                    break;
                case 'ArrowLeft':
                case 'a':
                    movePlayer(-PLAYER_SPEED, 0);
                    break;
                case 'ArrowRight':
                case 'd':
                    movePlayer(PLAYER_SPEED, 0);
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [movePlayer]);

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-xl font-bold text-green-600">
                    <Sparkles className="w-6 h-6" />
                    Score: {score}
                </div>
                <div className="flex items-center gap-2 text-xl font-bold text-red-600">
                    <Timer className="w-6 h-6" />
                    Time: {timeLeft}
                </div>
            </div>

            <div
                className="relative w-full bg-blue-100 border-4 border-blue-300 rounded-lg overflow-hidden"
                style={{ height: `${GAME_AREA_HEIGHT}px`, width: `${GAME_AREA_WIDTH}px`, margin: '0 auto' }}
            >

                <div 
                    className="absolute transition-all duration-75"
                    style={{ top: playerPos.y, left: playerPos.x }}
                >
                    <User className="w-6 h-6 text-black" />
                </div>

                {items.map(item => (
                    <div
                        key={item.id}
                        className="absolute"
                        style={{ top: item.y, left: item.x }}
                    >
                        {ITEM_ICONS[item.type]}
                    </div>
                ))}
            </div>
        </div>
    );
}
