import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Play, RotateCw, Timer, TreePine, Shield, Zap, Sprout, Rabbit, Flame, Trash2, Axe, Heart } from 'lucide-react';

// --- Game Constants ---
const GAME_TIME = 45;
const PLAYER_SPEED = 20;
const GAME_AREA_WIDTH = 500;
const GAME_AREA_HEIGHT = 400;

// Define item types and their properties
const ITEM_TYPES = {
    ORB: 'orb',
    HEAL: 'heal',
    ANIMAL: 'animal',
    FIRE: 'fire',
    POLLUTION: 'pollution',
    LOGGER: 'logger'
};

const ITEM_ICONS = {
    [ITEM_TYPES.ORB]: <Zap className="w-6 h-6 text-yellow-400" />,
    [ITEM_TYPES.HEAL]: <Sprout className="w-6 h-6 text-green-500" />,
    [ITEM_TYPES.ANIMAL]: <Rabbit className="w-6 h-6 text-amber-700" />,
    [ITEM_TYPES.FIRE]: <Flame className="w-6 h-6 text-red-600" />,
    [ITEM_TYPES.POLLUTION]: <Trash2 className="w-6 h-6 text-gray-600" />,
    [ITEM_TYPES.LOGGER]: <Axe className="w-6 h-6 text-stone-500" />
};

// Points +/- Forest Health
const ITEM_POINTS = {
    [ITEM_TYPES.ORB]: 10,
    [ITEM_TYPES.HEAL]: 15,
    [ITEM_TYPES.ANIMAL]: 25,
    [ITEM_TYPES.FIRE]: -20,
    [ITEM_TYPES.POLLUTION]: -10,
    [ITEM_TYPES.LOGGER]: -15
};

// Array of conservation tips for the end screen
const CONSERVATION_TIPS = [
    "Plant native trees to support local wildlife and combat climate change.",
    "Always extinguish campfires completely to prevent devastating forest fires.",
    "Stay on marked trails when hiking to protect fragile ecosystems and small plants.",
    "Support sustainable forestry practices by buying certified wood products.",
    "Reduce your paper consumption and always recycle paper and cardboard.",
    "Never leave trash behind. 'Pack it in, pack it out' to keep forests clean."
];

export default function ForestGuardian({ onBack }) {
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
            <TreePine className="w-24 h-24 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Forest Guardian</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Move around the forest to protect nature. Collect good items and stop the threats!
            </p>
            <div className="space-y-4 mb-8 text-left max-w-sm mx-auto">
                <h3 className="text-xl font-semibold text-gray-700">Rules:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Use <span className="font-mono bg-gray-200 px-2 py-1 rounded">Arrow Keys</span> or <span className="font-mono bg-gray-200 px-2 py-1 rounded">W,A,S,D</span> to move.</li>
                    <li><Zap className="w-5 h-5 inline-block text-yellow-400" /> <Sprout className="w-5 h-5 inline-block text-green-500" /> <Rabbit className="w-5 h-5 inline-block text-amber-700" /> Collect items to boost forest health.</li>
                    <li><Flame className="w-5 h-5 inline-block text-red-600" /> <Trash2 className="w-5 h-5 inline-block text-gray-600" /> <Axe className="w-5 h-5 inline-block text-stone-500" /> Avoid threats that damage the forest.</li>
                    <li>Protect the forest for {GAME_TIME} seconds!</li>
                </ul>
            </div>
            <button
                onClick={onStart}
                className="w-full max-w-xs flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
            >
                <Play className="w-5 h-5" />
                Start Protecting
            </button>
        </div>
    );
}

function EndScreen({ score, onRestart }) {
    const [tip] = useState(CONSERVATION_TIPS[Math.floor(Math.random() * CONSERVATION_TIPS.length)]);

    return (
        <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Time's Up!</h2>
            <p className="text-lg text-gray-600 mb-4">You fought bravely for the forest.</p>
            <div className="text-5xl font-bold text-green-700 mb-6">{score} <span className="text-3xl">Forest Health</span></div>

            <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-8">
                <h4 className="font-semibold text-green-800 mb-2">Eco-Tip:</h4>
                <p className="text-green-700">{tip}</p>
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
    const [score, setScore] = useState(100);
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
        itemSpawnerRef.current = setInterval(spawnItem, 1200);
        return () => clearInterval(itemSpawnerRef.current);
    }, []);

    const spawnItem = () => {
        const typeRoll = Math.random();
        let type;
        if (typeRoll < 0.3) type = ITEM_TYPES.ORB;
        else if (typeRoll < 0.45) type = ITEM_TYPES.HEAL;
        else if (typeRoll < 0.55) type = ITEM_TYPES.ANIMAL;
        else if (typeRoll < 0.75) type = ITEM_TYPES.FIRE;
        else if (typeRoll < 0.90) type = ITEM_TYPES.POLLUTION;
        else type = ITEM_TYPES.LOGGER;

        const newItem = {
            id: Math.random(),
            type: type,
            x: Math.random() * (GAME_AREA_WIDTH - 30),
            y: Math.random() * (GAME_AREA_HEIGHT - 30)
        };
        setItems(prevItems => [...prevItems.slice(-15), newItem]);
    };

    const movePlayer = useCallback((dx, dy) => {
        setPlayerPos(prevPos => {
            const newPos = {
                x: Math.max(0, Math.min(prevPos.x + dx, GAME_AREA_WIDTH - 24)),
                y: Math.max(0, Math.min(prevPos.y + dy, GAME_AREA_HEIGHT - 24))
            };

            // Check for collisions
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

    // --- Render ---
    const healthColor = score > 50 ? 'text-green-600' : 'text-red-600';

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4">
                <div className={`flex items-center gap-2 text-xl font-bold ${healthColor}`}>
                    <Heart className="w-6 h-6" />
                    Health: {score}
                </div>
                <div className="flex items-center gap-2 text-xl font-bold text-gray-700">
                    <Timer className="w-6 h-6" />
                    Time: {timeLeft}
                </div>
            </div>

            <div
                className="relative w-full bg-green-100 border-4 border-green-300 rounded-lg overflow-hidden"
                style={{ height: `${GAME_AREA_HEIGHT}px`, width: `${GAME_AREA_WIDTH}px`, margin: '0 auto' }}
            >

                <div 
                    className="absolute transition-all duration-75"
                    style={{ top: playerPos.y, left: playerPos.x }}
                >
                    <Shield className="w-6 h-6 text-blue-700" fill="currentColor" />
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
