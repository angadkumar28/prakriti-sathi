import React from 'react';
import { Target, Sprout } from 'lucide-react';

export default function ChallengeModalContent({ challenge, isCompleted, onComplete }) {
    return (
        <div>
            <Target className="w-16 h-16 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{challenge.title}</h2>
            <div className="font-medium text-yellow-600 flex items-center gap-1 mb-4 text-lg">
                <Sprout className="w-5 h-5" /> {challenge.points} Points
            </div>
            <p className="text-gray-600 mb-6">{challenge.description}</p>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Submit Proof</h3>
            <div className="mb-6 p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <p className="text-gray-500 mb-2">Upload a photo or short video</p>
                <input 
                    type="file" 
                    disabled={isCompleted}
                    className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
                />
            </div>

            <button
                onClick={() => onComplete(challenge.id)}
                disabled={isCompleted}
                className="w-full py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                {isCompleted ? 'Challenge Completed' : 'Submit Proof & Get Points'}
            </button>
        </div>
    );
}