import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

// --- 10 Questions for game ---
const questionsData = [
    {
        id: 1,
        questionText: "Which is more eco-friendly for shopping?",
        options: [
            { text: "Plastic Bag", emoji: "🛍️", isCorrect: false },
            { text: "Cloth Bag", emoji: "👜", isCorrect: true },
        ],
        explanation: "Cloth bags are reusable and significantly reduce plastic waste and ocean pollution."
    },
    {
        id: 2,
        questionText: "What's a better choice for your daily coffee?",
        options: [
            { text: "Reusable Mug", emoji: "☕", isCorrect: true },
            { text: "Disposable Cup", emoji: "🗑️", isCorrect: false },
        ],
        explanation: "Disposable cups, even paper ones, often have a plastic lining and are hard to recycle."
    },
    {
        id: 3,
        questionText: "For a short trip, which is the greener option?",
        options: [
            { text: "Driving a Car", emoji: "🚗", isCorrect: false },
            { text: "Riding a Bike", emoji: "🚲", isCorrect: true },
        ],
        explanation: "Bikes produce zero emissions, are great for your health, and reduce traffic."
    },
    {
        id: 4,
        questionText: "Which light bulb saves the most energy?",
        options: [
            { text: "LED Bulb", emoji: "💡", isCorrect: true },
            { text: "Incandescent Bulb", emoji: "💡", isCorrect: false },
        ],
        explanation: "LED bulbs use up to 85% less energy and last much, much longer."
    },
    {
        id: 5,
        questionText: "What type of diet generally has a smaller carbon footprint?",
        options: [
            { text: "Meat-Heavy Diet", emoji: "🥩", isCorrect: false },
            { text: "Plant-Based Diet", emoji: "🌱", isCorrect: true },
        ],
        explanation: "Raising livestock requires more land and water and produces more greenhouse gases."
    },
    {
        id: 6,
        questionText: "What should you do when you leave a room?",
        options: [
            { text: "Turn off the lights", emoji: "⚫", isCorrect: true },
            { text: "Leave lights on", emoji: "🟡", isCorrect: false },
        ],
        explanation: "Turning off lights when not in use is a simple way to conserve energy."
    },
    {
        id: 7,
        questionText: "Which is better for water conservation?",
        options: [
            { text: "Taking a long bath", emoji: "🛁", isCorrect: false },
            { text: "Taking a short shower", emoji: "🚿", isCorrect: true },
        ],
        explanation: "A short 5-minute shower uses significantly less water than a full bath."
    },
    {
        id: 8,
        questionText: "What's the best way to drink water on the go?",
        options: [
            { text: "Reusable Bottle", emoji: "💧", isCorrect: true },
            { text: "Single-Use Plastic Bottle", emoji: "🍼", isCorrect: false },
        ],
        explanation: "Single-use plastic bottles are a major source of pollution. A reusable bottle is best."
    },
    {
        id: 9,
        questionText: "When you need new clothes, what's a sustainable choice?",
        options: [
            { text: "Buying brand new", emoji: "🏷️", isCorrect: false },
            { text: "Thrifting (Second-hand)", emoji: "♻️", isCorrect: true },
        ],
        explanation: "Thrifting extends the life of clothes and reduces the demand for 'fast fashion'."
    },
    {
        id: 10,
        questionText: "What should you do with fruit and vegetable scraps?",
        options: [
            { text: "Compost them", emoji: "🍂", isCorrect: true },
            { text: "Throw in trash", emoji: "🗑️", isCorrect: false },
        ],
        explanation: "Composting food scraps reduces methane emissions from landfills and creates healthy soil."
    }
];

export default function EcoChoice({ onBack }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [score, setScore] = useState(0);
    const [gameFinished, setGameFinished] = useState(false);

    const currentQuestion = questionsData[currentQuestionIndex];

    const handleChoice = (isCorrect) => {
        if (feedback) return; 

        if (isCorrect) {
            setFeedback('correct');
            setScore(score + 1);
        } else {
            setFeedback('incorrect');
        }
    };

    const handleNext = () => {
        setFeedback(null);
        const nextIndex = currentQuestionIndex + 1;

        if (nextIndex < questionsData.length) {
            setCurrentQuestionIndex(nextIndex);
        } else {
            setGameFinished(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setFeedback(null);
        setGameFinished(false);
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

            {gameFinished ? (
                <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200 text-center">
                    <h1 className="text-3xl font-bold text-green-800 mb-4">
                        Game Over!
                    </h1>
                    <p className="text-xl text-gray-700 mb-6">
                        Your final score is:
                    </p>
                    <p className="text-6xl font-bold text-green-600 mb-8">
                        {score} / {questionsData.length}
                    </p>
                    <button
                        onClick={handleRestart}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
                    >
                        <RotateCcw className="w-5 h-5" />
                        Play Again
                    </button>
                </div>

            ) : (

                <>
                    <h1 className="text-3xl font-bold text-green-800 mb-2">
                        Spot the Eco-Friendly Option
                    </h1>
                    <p className="text-lg text-gray-700 mb-8">
                        Question {currentQuestionIndex + 1} of {questionsData.length}
                    </p>

                    <div className="bg-white p-6 rounded-lg shadow-xl border border-gray-200">
                        <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                            {currentQuestion.questionText}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {currentQuestion.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleChoice(option.isCorrect)}
                                    disabled={feedback}
                                    className={`p-6 border-2 rounded-lg text-center transition-all disabled:opacity-70
                                        ${feedback && option.isCorrect ? 'border-green-500 bg-green-50' : ''}
                                        ${feedback && !option.isCorrect ? 'border-red-500 bg-red-50' : ''}
                                        ${!feedback ? 'border-gray-300 hover:border-blue-500' : ''}
                                    `}
                                >
                                    <span className="text-7xl" role="img" aria-label={option.text}>{option.emoji}</span>
                                    <span className="block mt-2 text-xl font-medium text-gray-700">{option.text}</span>
                                </button>
                            ))}
                        </div>

                        {feedback && (
                            <div className="mt-6">
                                {feedback === 'correct' ? (
                                    <div className="p-4 bg-green-100 text-green-800 rounded-lg">
                                        <h4 className="font-bold">Correct!</h4>
                                        <p>{currentQuestion.explanation}</p>
                                    </div>
                                ) : (
                                    <div className="p-4 bg-red-100 text-red-800 rounded-lg">
                                        <h4 className="font-bold">Not quite...</h4>
                                        <p>The correct answer was the better option.</p>
                                    </div>
                                )}
                                
                                <button
                                    onClick={handleNext}
                                    className="w-full mt-4 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
                                >
                                    {currentQuestionIndex < questionsData.length - 1 ? "Next Question" : "Finish Game"}
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}