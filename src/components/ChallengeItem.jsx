import { Sprout, CheckCircle2 } from 'lucide-react';

export default function ChallengeItem({ challenge, isCompleted, onSelect }) {
    return (
        <button 
            onClick={onSelect}
            className={`flex flex-col md:flex-row justify-between md:items-center p-6 bg-white w-full rounded-lg shadow-lg border text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                isCompleted ? 'border-green-300 bg-green-50' : 'border-gray-200'
            }`}
        >
            <div className="flex-1 mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
            </div>
            <div className="flex items-center gap-4">
                <div className={`font-medium flex items-center gap-1 text-lg ${isCompleted ? 'text-green-600' : 'text-yellow-600'}`}>
                    <Sprout className="w-5 h-5" /> {challenge.points} Points
                </div>
                {isCompleted && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                <span className="hidden md:inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium">
                    {isCompleted ? 'View' : 'Start'}
                </span>
            </div>
        </button>
    );
}