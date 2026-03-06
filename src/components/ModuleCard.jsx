import { Sprout, CheckCircle2 } from 'lucide-react';

export default function ModuleCard({ module, icon: Icon, isCompleted, onSelect }) {
    return (
        <button 
            onClick={onSelect}
            className={`p-6 bg-white rounded-lg shadow-lg border text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                isCompleted ? 'border-green-300 bg-green-50' : 'border-gray-200'
            }`}
        >
            <div className="flex justify-between items-start">
                <Icon className={`w-12 h-12 mb-4 ${isCompleted ? 'text-green-500' : 'text-green-600'}`} />
                {isCompleted && <CheckCircle2 className="w-6 h-6 text-green-500" />}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{module.title}</h3>
            <p className="text-gray-600 mb-4">{module.description}</p>
            <div className={`font-medium flex items-center gap-1 ${isCompleted ? 'text-green-600' : 'text-yellow-600'}`}>
                <Sprout className="w-5 h-5" /> {module.points} Points
            </div>
        </button>
    );
}