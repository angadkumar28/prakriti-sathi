import React, { useState } from 'react';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // --- Email/Password Sign-in/Sign-up ---
    const handleAuthAction = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isSignUp) {
                if (password !== confirmPassword) {
                    throw new Error("Passwords do not match.");
                }

                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;
                
                const userRef = doc(db, 'users', user.uid);
                const emailName = user.email.split('@')[0];
                
                const newUserData = {
                    name: (emailName.charAt(0).toUpperCase() + emailName.slice(1)),
                    email: user.email,
                    points: 0,
                    createdAt: serverTimestamp()
                };
                
                await setDoc(userRef, newUserData);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
        } catch (err) {
            setLoading(false); 
            console.error("Auth Error:", err.code, err.message); 

            if (isSignUp) {
                if (err.message === "Passwords do not match.") {
                    setError("Passwords do not match.");
                    return;
                }
                switch (err.code) {
                    case 'auth/email-already-in-use':
                        setError('This email is already registered. Please try logging in.');
                        break;
                    case 'auth/weak-password':
                        setError('Password is too weak. Must be at least 6 characters.');
                        break;
                    default:
                        setError('Failed to create account. Please try again.');
                }
            } else {
                switch (err.code) {
                    case 'auth/invalid-credential':
                    case 'auth/user-not-found':
                    case 'auth/wrong-password':
                        setError('Email not found or password incorrect. New user? Please Sign Up.');
                        break;
                    default:
                        setError('Failed to log in. Please try again.');
                }
            }
        }
    };

    // ---  Google Sign-in Handler ---
    const handleGoogleSignIn = async () => {
        setLoading(true);
        setError('');
        const provider = new GoogleAuthProvider();

        try {
            const userCredential = await signInWithPopup(auth, provider);
            const user = userCredential.user;
            const userRef = doc(db, 'users', user.uid);
            const userDoc = await getDoc(userRef);

            if (!userDoc.exists()) {
                const newUserData = {
                    name: user.displayName || user.email.split('@')[0],
                    email: user.email,
                    points: 0,
                    createdAt: serverTimestamp()
                };
                await setDoc(userRef, newUserData);
            }


        } catch (err) {
            setLoading(false);
            console.error("Google Sign-in Error:", err.code, err.message);
            setError('Failed to sign in with Google. Please try again.');
        }
    };

    // --- Password Reset ---
    const handlePasswordReset = async () => {
        if (!email) {
            toast.error("Please enter your email address to reset password.");
            return;
        }
        setLoading(true);
        setError('');
        try {
            await sendPasswordResetEmail(auth, email);
            toast.success("Password reset email sent! Check your inbox.");
            setLoading(false);
        } catch (err) {
            setError(err.message);
            toast.error(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-500 to-emerald-600">
            <div className="w-full max-w-md p-8 m-4 bg-white rounded-2xl shadow-2xl">
                <div className="mb-6 text-center">
                    <img src="/logo.jpg" alt="PrakritiSathi logo" className="w-16 h-16 mx-auto" />
                    <h1 className="text-4xl font-bold text-green-800">PrakritiSathi</h1>
                    <p className="text-lg text-gray-600">Join the Mission</p>
                </div>
                
                {error && <p className="mb-4 text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
                
                <form onSubmit={handleAuthAction}>
                    <div className="mb-4">
                        <label className="block mb-2 font-medium text-gray-700" htmlFor="email">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block mb-2 font-medium text-gray-700" htmlFor="password">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength="6"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    {isSignUp && (
                        <>
                            <div className="mb-6">
                                <label className="block mb-2 font-medium text-gray-700" htmlFor="confirm-password">
                                    Confirm Password
                                </label>
                                <input
                                    id="confirm-password"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    minLength="6"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                        </>
                    )}

                    {!isSignUp && (
                        <div className="mb-4 text-right">
                            <button
                                type="button" 
                                onClick={handlePasswordReset}
                                disabled={loading}
                                className="text-sm font-medium text-green-600 hover:underline disabled:text-gray-400"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 flex justify-center items-center"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : (isSignUp ? 'Sign Up' : 'Login')}
                    </button>
                </form>


                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">
                            Or continue with
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full flex justify-center items-center gap-3 py-3 font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300 disabled:bg-gray-100"
                >

                    <svg className="w-5 h-5" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                        <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                    Sign in with Google
                </button>


                <p className="mt-6 text-center">
                    {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                    <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="ml-2 font-medium text-green-600 hover:underline"
                    >
                        {isSignUp ? 'Login' : 'Sign Up'}
                    </button>
                </p>
            </div>
        </div>
    );
}