import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import { db } from './firebase/config.js';
import { doc, runTransaction } from 'firebase/firestore';
import { Clock, HelpCircle, Sprout, CheckCircle, BarChart, Search, Loader2, CheckSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';

function Modal({ children, onClose }) {
    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-green-900 bg-opacity-70 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-lg rounded-2xl shadow-2xl relative flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()} 
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="overflow-y-auto p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}

const quizData = [
    {
        id: "climate-basics",
        title: "Climate Change Basics",
        category: "Climate & Weather",
        difficulty: "Easy",
        description: "Test your knowledge about climate change fundamentals, greenhouse gases, and global warming.",
        time: 10,
        points: 50,
        questions: [
            {
                question: "What is the most abundant greenhouse gas in Earth's atmosphere?",
                options: ["Methane", "Carbon Dioxide (CO2)", "Water Vapor", "Nitrous Oxide"],
                correctAnswer: 2
            },
            {
                question: "Which human activity is the largest source of man-made CO2 emissions?",
                options: ["Deforestation", "Farming", "Burning fossil fuels (coal, oil, gas)", "Industrial processes"],
                correctAnswer: 2
            },
            {
                question: "What is the 'Greenhouse Effect'?",
                options: [
                    "Plants growing faster in a greenhouse",
                    "The atmosphere trapping the sun's heat",
                    "The cooling of the Earth's poles",
                    "A new sustainable energy source"
                ],
                correctAnswer: 1
            },
            {
                question: "Which of these is a major consequence of global warming?",
                options: ["Rising sea levels", "More frequent earthquakes", "Stronger magnetic fields", "Better crop yields everywhere"],
                correctAnswer: 0
            },
            {
                question: "What is a 'carbon footprint'?",
                options: [
                    "A fossil of a foot",
                    "The total amount of greenhouse gases produced by a person or organization",
                    "A type of shoe made from recycled materials",
                    "A way to measure forest density"
                ],
                correctAnswer: 1
            }
        ]
    },
    {
        id: "renewable-energy",
        title: "Renewable Energy",
        category: "Sustainable Living",
        difficulty: "Medium",
        description: "Challenge yourself with questions about solar, wind, hydro, and other renewable energy sources.",
        time: 15,
        points: 75,
        questions: [
            {
                question: "Which renewable energy source uses photovoltaic (PV) cells to generate electricity?",
                options: ["Wind", "Solar", "Geothermal", "Hydroelectric"],
                correctAnswer: 1
            },
            {
                question: "What is the main disadvantage of wind power?",
                options: ["It's not clean", "It's intermittent (doesn't blow all the time)", "It's too expensive", "It uses too much water"],
                correctAnswer: 1
            },
            {
                question: "Which of these is NOT considered a renewable energy source?",
                options: ["Natural Gas", "Biomass", "Geothermal", "Tidal Power"],
                correctAnswer: 0
            },
            {
                question: "What type of renewable energy comes from the heat inside the Earth?",
                options: ["Hydroelectric", "Solar", "Nuclear", "Geothermal"],
                correctAnswer: 3
            },
            {
                question: "Hydropower generates electricity using...",
                options: ["Moving water", "Hot steam", "Sunlight", "Radioactive decay"],
                correctAnswer: 0
            }
        ]
    },
    {
        id: "ocean-conservation",
        title: "Ocean Conservation",
        category: "Conservation",
        difficulty: "Medium",
        description: "Learn about marine ecosystems, ocean pollution, and conservation efforts.",
        time: 12,
        points: 65,
        questions: [
            {
                question: "What is the 'Great Pacific Garbage Patch'?",
                options: ["A large marine protected area", "An underwater volcano", "A massive collection of floating plastic trash", "A new coral reef"],
                correctAnswer: 2
            },
            {
                question: "What is 'ocean acidification'?",
                options: ["The ocean becoming more acidic due to absorbing CO2", "A type of acid rain over the sea", "A method to clean up oil spills", "A process that creates more salt"],
                correctAnswer: 0
            },
            {
                question: "What is 'coral bleaching'?",
                options: ["When corals turn white due to stress, often from warm water", "A natural color change in winter", "A disease spread by fish", "Using bleach to clean coral"],
                correctAnswer: 0
            },
            {
                question: "Which of these is the biggest threat to whales and dolphins?",
                options: ["Loud beach music", "Entanglement in fishing gear", "Shark attacks", "Lightning strikes"],
                correctAnswer: 1
            },
            {
                question: "What is a 'Marine Protected Area' (MPA)?",
                options: ["A part of the ocean where fishing and other activities are restricted", "A military zone at sea", "An underwater museum", "A large aquarium"],
                correctAnswer: 0
            }
        ]
    },
    {
        id: "biodiversity-quiz",
        title: "Biodiversity Quiz",
        category: "Ecosystems",
        difficulty: "Hard",
        description: "Advanced questions about biodiversity, species interactions, and ecosystem dynamics.",
        time: 20,
        points: 100,
        questions: [
            {
                question: "What is a 'keystone species'?",
                options: ["The most common species in an ecosystem", "A species that is locked in a cage", "A species that has a disproportionately large effect on its ecosystem", "The first species to be discovered"],
                correctAnswer: 2
            },
            {
                question: "Which of the following is the BIGGEST threat to global biodiversity?",
                options: ["Volcanic eruptions", "Habitat loss and degradation", "Zoos", "Collecting stamps"],
                correctAnswer: 1
            },
            {
                question: "What is an 'endemic species'?",
                options: ["A species that is about to go extinct", "A species that is native to and found only within a limited area", "A species that causes disease", "A species that lives in all continents"],
                correctAnswer: 1
            },
            {
                question: "The 'Sixth Extinction' refers to...",
                options: ["The extinction of the dinosaurs", "A science fiction movie", "The current, ongoing extinction event caused by human activity", "The extinction of the Dodo bird"],
                correctAnswer: 2
            },
            {
                question: "What is 'genetic diversity'?",
                options: ["The variety of different genes within a single species", "How many species there are", "Different types of ecosystems", "A collection of designer jeans"],
                correctAnswer: 0
            }
        ]
    },
    {
        id: "sustainable-living",
        title: "Sustainable Living",
        category: "Sustainable Living",
        difficulty: "Easy",
        description: "Questions about eco-friendly daily habits and sustainable lifestyle choices.",
        time: 8,
        points: 40,
        questions: [
            {
                question: "What are the '3 R's' of waste management, in the correct order?",
                options: [
                    "Recycle, Reuse, Reduce",
                    "Reduce, Reuse, Recycle",
                    "Reuse, Repurpose, Recycle",
                    "Reduce, Refuse, Repurpose"
                ],
                correctAnswer: 1
            },
            {
                question: "What is 'composting'?",
                options: [
                    "A way to dispose of batteries",
                    "The process of building a landfill",
                    "The natural process of recycling organic matter (like food scraps) into fertilizer",
                    "A method for cleaning water"
                ],
                correctAnswer: 2
            },
            {
                question: "Which of these common items is often NOT recyclable in standard bins?",
                options: ["Plastic water bottles", "Greasy pizza boxes", "Aluminum cans", "Glass jars"],
                correctAnswer: 1
            },
            {
                question: "What is 'e-waste'?",
                options: ["Eco-friendly waste", "Estimated waste", "Electronic waste (like old phones, computers)", "Extra waste"],
                correctAnswer: 2
            },
            {
                question: "What does the 'Reduce' in 'Reduce, Reuse, Recycle' mean?",
                options: ["To use less stuff in the first place", "To make trash bins smaller", "To find a new purpose for an item", "To sort your trash"],
                correctAnswer: 0
            }
        ]
    },
    {
        id: "water-conservation",
        title: "Water Conservation",
        category: "Conservation",
        difficulty: "Hard",
        description: "Test your knowledge of water usage, scarcity, and conservation techniques.",
        time: 12,
        points: 65,
        questions: [
            {
                question: "Approximately what percentage of Earth's water is fresh water (not salty)?",
                options: ["50%", "25%", "10%", "2.5%"],
                correctAnswer: 3
            },
            {
                question: "What is 'greywater'?",
                options: ["Water from the ocean", "Water that is safe to drink", "Wastewater from toilets", "Wastewater from sinks, showers, and laundry"],
                correctAnswer: 3
            },
            {
                question: "What sector uses the most fresh water globally?",
                options: ["Household use (drinking, cleaning)", "Industry and manufacturing", "Agriculture (farming)", "Energy production"],
                correctAnswer: 2
            },
            {
                question: "What is 'water scarcity'?",
                options: ["The high price of bottled water", "A lack of sufficient water resources to meet demands", "A fear of water", "A type of water filter"],
                correctAnswer: 1
            },
            {
                question: "Which of these is the MOST effective way to save water at home?",
                options: ["Turning off the tap while brushing teeth", "Fixing leaky faucets and toilets", "Using a low-flow showerhead", "All of the above are highly effective"],
                correctAnswer: 3
            }
        ]
    },
];

// --- Main Page Component ---
export default function EcoQuizzes() {
    const { userData } = useAuth();
    const [selectedQuiz, setSelectedQuiz] = useState(null);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-green-800">Test Your Knowledge</h1>
                    <p className="text-lg text-gray-600">Challenge yourself with environmental quizzes and earn eco-points!</p>
                </div>
                {userData && (
                    <div className="px-5 py-3 bg-yellow-400 text-yellow-900 font-bold rounded-full flex items-center gap-2 shadow-lg">
                        <Sprout className="w-5 h-5" />
                        <span>{userData.points || 0} Points</span>
                    </div>
                )}
            </div>

            <div className="mb-8 p-6 bg-white rounded-lg shadow-md border border-gray-200 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search quizzes..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        <Search className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option>All Categories</option>
                        <option>Climate & Weather</option>
                        <option>Sustainable Living</option>
                        <option>Conservation</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option>All Levels</option>
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quizData.map((quiz) => (
                    <QuizCard 
                        key={quiz.id} 
                        quiz={quiz} 
                        userData={userData}
                        onStart={() => setSelectedQuiz(quiz)} 
                    />
                ))}
            </div>

            {selectedQuiz && (
                <Modal onClose={() => setSelectedQuiz(null)}>
                    <QuizModalContent 
                        quiz={selectedQuiz}
                        onClose={() => setSelectedQuiz(null)}
                    />
                </Modal>
            )}
        </div>
    );
}

// --- Quiz Card Sub-Component ---
function QuizCard({ quiz, userData, onStart }) {
    const { id, title, category, difficulty, description, time, points, questions } = quiz;
    const bestScore = userData?.quizScores?.[id] || 0;
    const isCompleted = bestScore > 0;

    const getDifficultyClass = (level) => {
        switch (level) {
            case "Easy": return "bg-green-100 text-green-700";
            case "Medium": return "bg-yellow-100 text-yellow-700";
            case "Hard": return "bg-red-100 text-red-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className={`bg-white rounded-lg shadow-lg border ${isCompleted ? 'border-green-300' : 'border-gray-200'} flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
            <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    {isCompleted && <CheckCircle className="w-6 h-6 text-green-500" />}
                </div>
                <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                        {category}
                    </span>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getDifficultyClass(difficulty)}`}>
                        {difficulty}
                    </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{description}</p>
            </div>
            
            <div className="border-t border-gray-100 px-6 py-4">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {time} min</span>
                    <span className="flex items-center gap-1"><HelpCircle className="w-4 h-4" /> {questions.length} Qs</span>
                    <span className="flex items-center gap-1"><Sprout className="w-4 h-4" /> {points} pts</span>
                </div>
                
                {isCompleted && (
                    <div className="mb-4 text-center text-green-700 font-medium">
                        <BarChart className="w-5 h-5 inline-block mr-1" />
                        Best Score: {bestScore}%
                    </div>
                )}
                
                <button
                    onClick={onStart}
                    className={`w-full py-3 font-bold rounded-lg transition-colors ${
                        isCompleted
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                >
                    {isCompleted ? 'Retake Quiz' : 'Start Quiz'}
                </button>
            </div>
        </div>
    );
}

// --- Quiz Modal Content Sub-Component ---
function QuizModalContent({ quiz, onClose }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [error, setError] = useState('');

    const question = quiz.questions[currentQuestionIndex];

    const handleAnswerSelect = (index) => {
        setSelectedAnswer(index);
        setError('');
    };

    const handleNext = () => {
        if (selectedAnswer === null) {
            setError('Please select an answer.');
            return;
        }

        if (selectedAnswer === question.correctAnswer) {
            setScore(prev => prev + 1);
        }

        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
        } else {
            setIsFinished(true);
        }
    };

    if (isFinished) {
        return <QuizResults 
                    quiz={quiz} 
                    score={score} 
                    onClose={onClose} 
                />;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{quiz.title}</h2>
            <p className="text-gray-500 mb-4 font-medium">
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </p>

            <p className="font-medium mb-4 text-lg">{question.question}</p>

            <div className="space-y-3">
                {question.options.map((option, index) => (
                    <label 
                        key={index} 
                        className={`block p-4 border rounded-lg transition-colors cursor-pointer ${
                            selectedAnswer === index 
                                ? 'bg-green-100 border-green-400' 
                                : 'border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                        <input 
                            type="radio" 
                            name="quiz-option" 
                            checked={selectedAnswer === index}
                            onChange={() => handleAnswerSelect(index)}
                            className="mr-3" 
                        />
                        {option}
                    </label>
                ))}
            </div>

            {error && (
                <p className="mt-4 text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>
            )}

            <button
                onClick={handleNext}
                className="w-full mt-6 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300"
            >
                {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
        </div>
    );
}

// --- Quiz Results Sub-Component ---
function QuizResults({ quiz, score, onClose }) {
    const { user } = useAuth();
    const [isSaving, setIsSaving] = useState(true);
    const percentage = Math.round((score / quiz.questions.length) * 100);

    useEffect(() => {
        const saveScore = async () => {
            if (!user) {
                setIsSaving(false);
                return;
            }

            const userRef = doc(db, 'users', user.uid);
            const quizId = quiz.id;
            const pointsToAward = quiz.points;

            try {
                await runTransaction(db, async (transaction) => {
                    const userDoc = await transaction.get(userRef);
                    if (!userDoc.exists()) {
                        throw "User document does not exist!";
                    }

                    const currentPoints = userDoc.data().points || 0;
                    const currentQuizScores = userDoc.data().quizScores || {};
                    
                    const bestScore = currentQuizScores[quizId] || 0;
                    const isNewBestScore = percentage > bestScore;

                    const isFirstTime = !currentQuizScores[quizId];
                    
                    const newPoints = isFirstTime ? (currentPoints + pointsToAward) : currentPoints;

                    const newQuizScores = {
                        ...currentQuizScores,
                        [quizId]: isNewBestScore ? percentage : bestScore
                    };

                    transaction.update(userRef, { 
                        points: newPoints,
                        quizScores: newQuizScores
                    });
                });
                
                toast.success(`Quiz complete! You got ${percentage}%!`);
                if (percentage > (userData.quizScores?.[quizId] || 0)) {
                    toast.success('New high score!');
                }
            } catch (e) {
                console.error("Failed to save score: ", e);
                toast.error("Could not save your score.");
            }
            setIsSaving(false);
        };

        saveScore();
    }, [user, quiz, score, percentage]);

    if (isSaving) {
        return (
            <div className="text-center p-6">
                <Loader2 className="w-12 h-12 mx-auto text-green-600 animate-spin" />
                <p className="mt-4 text-lg font-medium text-green-700">Calculating your score...</p>
            </div>
        );
    }

    return (
        <div className="text-center">
            <CheckSquare className="w-20 h-20 mx-auto text-green-600" />
            <h2 className="text-3xl font-bold text-gray-800 mt-4">Quiz Complete!</h2>
            <p className="text-lg text-gray-600 mt-2">You scored:</p>
            <p className="text-6xl font-bold text-green-700 my-4">{percentage}%</p>
            <p className="text-xl text-gray-700">({score} out of {quiz.questions.length} correct)</p>
            
            <button
                onClick={onClose}
                className="w-full mt-8 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300"
            >
                Close
            </button>
        </div>
    );
}