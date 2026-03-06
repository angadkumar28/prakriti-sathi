import React, { useState } from 'react';
import { Recycle, TreePine, Waves, Sun, Sprout, CloudSun, PlayCircle, CheckSquare, Search } from 'lucide-react';
import RecycleRush from './RecycleRush.jsx';
import ForestGuardian from './ForestGuardian.jsx';
import OceanCleanup from './OceanCleanup.jsx';
import EcoChoice from './EcoChoice.jsx';
import EcoDetective from './EcoDetective.jsx';

const gamesData = [
    {
        icon: Recycle,
        title: "Recycle Rush",
        description: "Sort recycling items before they pile up! Test your speed and knowledge.",
        difficulty: "Easy",
        points: "25-50",
    },
    {
        icon: TreePine,
        title: "Forest Guardian",
        description: "Protect the forest from environmental threats. Make strategic decisions to save wildlife.",
        difficulty: "Medium",
        points: "50-100",
    },
    {
        icon: Waves,
        title: "Ocean Cleanup",
        description: "Clean up ocean pollution in this underwater adventure. Learn about marine conservation.",
        difficulty: "Medium",
        points: "40-80",
    },
    {
        icon: CheckSquare,
        title: "Spot the Eco-Friendly Option",
        description: "Choose the correct eco-friendly option between two choices. Test your knowledge!",
        difficulty: "Easy",
        points: "10-20",
    },
    {
        icon: Search,
        title: "Eco Detective",
        description: "Solve environmental mysteries! Find clues and identify the culprits.",
        difficulty: "Medium",
        points: "50-100",
    },
    {
        icon: Sun,
        title: "Energy Builder",
        description: "Build renewable energy systems for cities. Balance cost, efficiency, and environmental impact.",
        difficulty: "Hard",
        points: "75-150",
    },
    {
        icon: Sprout,
        title: "Eco Farm",
        description: "Manage a sustainable farm. Learn about organic farming, crop rotation, and soil health.",
        difficulty: "Medium",
        points: "60-120",
    },
    {
        icon: CloudSun,
        title: "Climate Challenge",
        description: "Navigate through different climate scenarios. Make decisions that affect global climate.",
        difficulty: "Hard",
        points: "100-200",
    },
];

export default function EcoGames() {
    
    const [currentGame, setCurrentGame] = useState(null);

    const handlePlay = (gameTitle) => {
        if (gameTitle === "Recycle Rush") {
            setCurrentGame("Recycle Rush");
        } else if (gameTitle === "Forest Guardian") {
            setCurrentGame("Forest Guardian");
        } else if (gameTitle === "Ocean Cleanup") {
            setCurrentGame("Ocean Cleanup");
        } else if (gameTitle === "Spot the Eco-Friendly Option") {
            setCurrentGame("Spot the Eco-Friendly Option");
        } else if (gameTitle === "Eco Detective") { 
            setCurrentGame("Eco Detective");
        } else {
            alert(`Starting ${gameTitle}!\n\n(This game is not built yet.)`);
        }
    };

    const renderCurrentGame = () => {
        switch (currentGame) {
            case "Recycle Rush":
                return <RecycleRush onBack={() => setCurrentGame(null)} />;
            case "Forest Guardian":
                return <ForestGuardian onBack={() => setCurrentGame(null)} />;
            case "Ocean Cleanup":
                return <OceanCleanup onBack={() => setCurrentGame(null)} />;
            case "Spot the Eco-Friendly Option": 
                return <EcoChoice onBack={() => setCurrentGame(null)} />;
            case "Eco Detective":
                return <EcoDetective onBack={() => setCurrentGame(null)} />;
            default:
                return null;
        }
    };

    return (
        <div>
            {currentGame ? (
                renderCurrentGame()
            
            ) : (

                <>
                    <h1 className="text-3xl font-bold text-green-800 mb-2">Eco Games</h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Play fun games while learning about environmental topics!
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {gamesData.map((game) => (
                            <GameCard 
                                key={game.title} 
                                game={game} 
                                onPlay={handlePlay} 
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

function GameCard({ game, onPlay }) {
    const { icon: Icon, title, description, difficulty, points } = game;
    const getDifficultyClass = (level) => {
        switch (level) {
            case "Easy": return "bg-green-100 text-green-700";
            case "Medium": return "bg-yellow-100 text-yellow-700";
            case "Hard": return "bg-red-100 text-red-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="p-6 flex-1">
                <Icon className="w-14 h-14 text-green-600 mb-4" />
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{description}</p>
            </div>

            <div className="px-6 pb-6">
                <div className="flex gap-2 mb-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getDifficultyClass(difficulty)}`}>
                        {difficulty}
                    </span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                        Points: {points}
                    </span>
                </div>
                <button
                    onClick={() => onPlay(title)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
                >
                    <PlayCircle className="w-5 h-5" />
                    PLAY NOW
                </button>
            </div>
        </div>
    );
}

