import { ArrowRight, User, CheckCircle, Trophy, Gamepad2 } from 'lucide-react';
export default function LandingPage({ onNavigateToAuth }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-green-50">
            <header className="p-6 flex justify-between items-center max-w-7xl mx-auto sticky top-0 bg-white/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-2">
                    <img src="/logo.jpg" alt="PrakritiSathi logo" className="w-8 h-8" />
                    <span className="text-2xl font-bold text-green-800">PrakritiSathi</span>
                </div>
                <nav className="hidden md:flex items-center gap-4">
                    <a href="#features" className="text-gray-600 hover:text-green-700 font-medium">Features</a>
                    <a href="#about" className="text-gray-600 hover:text-green-700 font-medium">About</a>
                    <button 
                        onClick={onNavigateToAuth} 
                        className="flex items-center gap-2 px-4 py-2 text-green-700 font-medium rounded-full hover:bg-green-100"
                    >
                        <User className="w-4 h-4" />
                        Login / Register
                    </button>
                </nav>
            </header>
            <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h1 className="text-5xl lg:text-7xl font-bold text-green-800 leading-tight">
                        Be Earth's friend, become Prakriti's Sathi
                    </h1>
                    <p className="mt-6 text-lg text-gray-600 max-w-lg">
                        Join thousands of students in our gamified environmental
                        education platform. Earn eco-points, complete challenges, and
                        make a real difference!
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={onNavigateToAuth}
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-green-600 text-white font-bold rounded-full text-lg shadow-lg hover:bg-green-700 transition duration-300"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={onNavigateToAuth}
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-700 font-bold rounded-full text-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition duration-300"
                        >
                            Login
                        </button>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-80 h-80 lg:w-96 lg:h-96 bg-green-100 rounded-full flex items-center justify-center">
                        <Globe className="w-48 h-48 lg:w-64 lg:h-64 text-green-300" />
                    </div>
                    <div className="mt-12 flex justify-center gap-8 text-center">
                        <div>
                            <p className="text-4xl font-bold text-green-700">1000+</p>
                            <p className="text-gray-500">Students</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-green-700">50+</p>
                            <p className="text-gray-500">Schools</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-green-700">100K+</p>
                            <p className="text-gray-500">Eco Points</p>
                        </div>
                    </div>
                </div>
            </main>

            <section id="features" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center text-green-800 mb-12">
                        Why Choose PrakritiSathi?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 bg-white rounded-lg shadow-lg border border-gray-100 text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-4 bg-green-100 rounded-full">
                                    <Gamepad2 className="w-8 h-8 text-green-600" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Gamified Learning</h3>
                            <p className="text-gray-600">
                                Earn points, unlock badges, and compete with friends while learning about the environment.
                            </p>
                        </div>
                        <div className="p-8 bg-white rounded-lg shadow-lg border border-gray-100 text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-4 bg-green-100 rounded-full">
                                    <CheckCircle className="w-8 h-8 text-green-600" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Real Challenges</h3>
                            <p className="text-gray-600">
                                Complete real-world eco-friendly tasks and make a genuine impact on the environment.
                            </p>
                        </div>
                        <div className="p-8 bg-white rounded-lg shadow-lg border border-gray-100 text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-4 bg-green-100 rounded-full">
                                    <Trophy className="w-8 h-8 text-green-600" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Competitions</h3>
                            <p className="text-gray-600">
                                Participate in school-wide competitions and see how your school ranks globally.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section id="about" className="py-20 bg-green-50/70">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-green-800 mb-6">About PrakritiSathi</h2>
                        <p className="text-gray-600 mb-6 text-lg">
                            PrakritiSathi is revolutionizing environmental education by making it interactive,
                            engaging, and rewarding. Our platform combines the best of gamification
                            with practical environmental learning.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-gray-700">Interactive quizzes and lessons</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-gray-700">Real-world eco challenges</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-gray-700">School-wide competitions</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-gray-700">Progress tracking and analytics</span>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-green-600 text-white p-10 rounded-lg shadow-xl">
                        <h3 className="text-3xl font-bold mb-4">Join the Movement</h3>
                        <p className="text-green-100 text-lg">
                            Be part of the next generation of environmental champions. Start your eco-journey today!
                        </p>
                        <button 
                            onClick={onNavigateToAuth}
                            className="mt-6 px-6 py-3 bg-white text-green-700 font-bold rounded-full shadow-md hover:bg-gray-100 transition duration-300"
                        >
                            Sign Up Now
                        </button>
                    </div>
                </div>
            </section>

            <footer className="bg-gray-800 text-gray-300 py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <img src="/logo.jpg" alt="PrakritiSathi logo" className="w-8 h-8" />
                            <span className="text-xl font-bold text-white">PrakritiSathi</span>
                        </div>
                        <p className="mt-2 text-sm text-gray-400">
                            Making environmental education fun and engaging for everyone.
                        </p>
                    </div>
                    <p className="text-sm mt-4 md:mt-0">
                        © 2025 PrakritiSathi. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}

function Globe(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    );
}