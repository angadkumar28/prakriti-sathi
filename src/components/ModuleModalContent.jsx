import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ModuleModalContent({ module, icon: Icon, isCompleted, onComplete }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null); 
    const [quizError, setQuizError] = useState('');

    const handleAnswerChange = (answerIndex) => {
        setSelectedAnswer(parseInt(answerIndex));
        setQuizError('');
    };

    const handleSubmitAnswer = () => {
        if (isCompleted) return;
        
        if (selectedAnswer === null) {
            setQuizError("Please select an answer.");
            return;
        }

        const currentQuestion = module.quiz[currentQuestionIndex];
        
        if (selectedAnswer === currentQuestion.correctAnswer) {
            setQuizError('');
            setSelectedAnswer(null); 
            
            if (currentQuestionIndex < module.quiz.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
            } else {
                toast.success("Great job! Quiz passed!");
                onComplete(module.id);
            }
        } else {
            setQuizError("Oops! That's not right. Please try again.");
        }
    };
    
    if (!module.quiz || module.quiz.length === 0) {
        return (
            <div>
                <Icon className="w-16 h-16 text-green-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{module.title}</h2>
                <div className="font-medium text-yellow-600 flex items-center gap-1 mb-4 text-lg">
                    <Sprout className="w-5 h-5" /> {module.points} Points
                </div>
                <p className="text-gray-600 mb-6">{module.content}</p>
                <button
                    onClick={() => onComplete(module.id)}
                    disabled={isCompleted}
                    className="w-full py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isCompleted ? 'Module Completed' : 'Mark as Completed & Get Points'}
                </button>
            </div>
        );
    }

    const question = module.quiz[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === module.quiz.length - 1;

    return (
        <div>
            <Icon className="w-16 h-16 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{module.title}</h2>
            <div className="font-medium text-yellow-600 flex items-center gap-1 mb-4 text-lg">
                <Sprout className="w-5 h-5" /> {module.points} Points
            </div>
            
            {currentQuestionIndex === 0 && !isCompleted && (
                <p className="text-gray-600 mb-6">{module.content}</p>
            )}
            
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Quiz</h3>
            <p className="text-gray-500 mb-4 font-medium">
                Question {currentQuestionIndex + 1} of {module.quiz.length}
            </p>

            <div>
                <p className="font-medium mb-3 text-lg">{question.question}</p>
                <div className="space-y-2">
                    {question.options.map((option, oIndex) => (
                        <label 
                            key={oIndex} 
                            className={`block p-3 border rounded-lg transition-colors ${
                                selectedAnswer === oIndex 
                                    ? 'bg-green-100 border-green-300' 
                                    : 'hover:bg-gray-50'
                            } ${isCompleted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                            <input 
                                type="radio" 
                                name={`quiz-question`}
                                value={oIndex}
                                checked={selectedAnswer === oIndex}
                                onChange={() => handleAnswerChange(oIndex)}
                                disabled={isCompleted}
                                className="mr-2" 
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            {quizError && (
                <p className="mt-4 text-center text-red-500 bg-red-100 p-3 rounded-lg">{quizError}</p>
            )}

            <button
                onClick={handleSubmitAnswer}
                disabled={isCompleted}
                className="w-full mt-6 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                {isCompleted 
                    ? 'Module Completed' 
                    : (isLastQuestion ? 'Submit Quiz & Get Points' : 'Next Question')}
            </button>
        </div>
    );
}