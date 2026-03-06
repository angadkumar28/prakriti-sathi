import React, { useState } from 'react';
import { ArrowLeft, FlaskConical, Fish, Factory, XCircle, Award, RotateCcw, FileText } from 'lucide-react';

const missionData = {
    title: "The Case of the Dying Fish",
    briefing: "Detective, we have a problem at Lake Blue. For the past two weeks, fish have been washing up on shore. The locals are worried. Your mission: Investigate the scene, find clues, and identify the culprit!",
    locations: [
        {
            id: "factory",
            name: "Factory Outlet Pipe",
            icon: Factory,
            clue: "You find a pipe releasing a strange, dark liquid into the lake. It smells like chemicals."
        },
        {
            id: "lab",
            name: "Water Sample Lab",
            icon: FlaskConical,
            clue: "The lab report for the lake water is in. It shows high levels of heavy metals, which are toxic to fish."
        },
        {
            id: "fisherman",
            name: "Fisherman's Hut",
            icon: Fish,
            clue: "A local fisherman tells you, 'This only started after the factory installed that new, loud machine two weeks ago!'"
        },
    ],
    analysis: {
        question: "Based on the clues, who is responsible for the fish deaths?",
        suspects: [
            { id: "s1", text: "The Nearby Factory", isCorrect: true },
            { id: "s2", text: "Local Farmers' Fertilizers", isCorrect: false },
            { id: "s3", text: "A Natural Algae Bloom", isCorrect: false },
        ]
    },
    reward: {
        title: "Eco Detective Badge",
        text: "You solved the case and helped save Lake Blue!"
    }
};

export default function EcoDetective({ onBack }) {
    const [gameState, setGameState] = useState('briefing');

    const [cluesFound, setCluesFound] = useState({
        factory: false,
        lab: false,
        fisherman: false,
    });

    const [feedback, setFeedback] = useState(null);

    const allCluesFound = Object.values(cluesFound).every(found => found === true);

    const handleFindClue = (clueId) => {
        setCluesFound(prev => ({ ...prev, [clueId]: true }));
    };

    const handleAccuse = (suspect) => {
        if (suspect.isCorrect) {
            setGameState('complete');
            setFeedback(null);
        } else {
            setFeedback("That doesn't seem right. Check the clues again!");
        }
    };

    const handleRestart = () => {
        setGameState('briefing');
        setCluesFound({ factory: false, lab: false, fisherman: false });
        setFeedback(null);
    };

    const renderBriefing = () => (
        <div className="text-center">
            <FileText className="w-16 h-16 mx-auto text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold mb-4">{missionData.title}</h2>
            <p className="text-lg text-gray-700 mb-8">{missionData.briefing}</p>
            <button
                onClick={() => setGameState('investigation')}
                className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
            >
                Start Investigation
            </button>
        </div>
    );

    const renderInvestigation = () => (
        <div>
            <h2 className="text-2xl font-bold mb-4">Investigate the Scene</h2>
            <p className="text-gray-600 mb-6">Visit locations to collect clues.</p>
            
            <div className="space-y-4">
                {missionData.locations.map((loc) => {
                    const Icon = loc.icon;
                    const isFound = cluesFound[loc.id];
                    
                    return (
                        <div key={loc.id} className={`p-4 border rounded-lg ${isFound ? 'bg-green-50 border-green-300' : 'bg-white border-gray-300'}`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Icon className={`w-8 h-8 ${isFound ? 'text-green-600' : 'text-gray-500'}`} />
                                    <span className="text-lg font-semibold">{loc.name}</span>
                                </div>
                                {!isFound && (
                                    <button
                                        onClick={() => handleFindClue(loc.id)}
                                        className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600"
                                    >
                                        Investigate
                                    </button>
                                )}
                            </div>
                            {isFound && (
                                <p className="mt-3 pl-11 text-gray-700">{loc.clue}</p>
                            )}
                        </div>
                    );
                })}
            </div>
            
            <button
                onClick={() => setGameState('analysis')}
                disabled={!allCluesFound}
                className="w-full mt-8 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-green-700"
            >
                Analyze Clues
            </button>
        </div>
    );

    const renderAnalysis = () => (
        <div>
            <h2 className="text-2xl font-bold mb-4">Who is the Culprit?</h2>
            <p className="text-gray-700 mb-6">{missionData.analysis.question}</p>
            
            <div className="space-y-3">
                {missionData.analysis.suspects.map((suspect) => (
                    <button
                        key={suspect.id}
                        onClick={() => handleAccuse(suspect)}
                        className="w-full p-4 text-left font-medium border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                    >
                        {suspect.text}
                    </button>
                ))}
            </div>
            
            {feedback && (
                <div className="mt-4 p-3 bg-red-100 text-red-800 rounded-lg flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    <span>{feedback}</span>
                </div>
            )}
        </div>
    );

    const renderComplete = () => (
        <div className="text-center">
            <Award className="w-20 h-20 mx-auto text-yellow-500 mb-4" />
            <h2 className="text-3xl font-bold text-green-700 mb-2">Mission Complete!</h2>
            <p className="text-lg text-gray-700 mb-4">
                You've earned the: <strong>{missionData.reward.title}</strong>
            </p>
            <p className="text-gray-600 mb-8">{missionData.reward.text}</p>
            
            <button
                onClick={handleRestart}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
            >
                <RotateCcw className="w-5 h-5" />
                Play Again
            </button>
        </div>
    );

    const renderGameState = () => {
        switch (gameState) {
            case 'briefing':
                return renderBriefing();
            case 'investigation':
                return renderInvestigation();
            case 'analysis':
                return renderAnalysis();
            case 'complete':
                return renderComplete();
            default:
                return renderBriefing();
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Games
            </button>

            <div className="bg-white p-6 rounded-lg shadow-xl border border-gray-200">
                {renderGameState()}
            </div>
        </div>
    );
}