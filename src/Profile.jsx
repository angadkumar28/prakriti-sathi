import React, { useState, useEffect } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { toast } from 'react-hot-toast';
import { User, Loader2, UploadCloud, Save } from 'lucide-react';

import { useAuth } from './context/AuthContext.jsx';
import { db, storage } from './firebase/config.js';


export default function Profile() {
    const { user, userData } = useAuth();
    const [name, setName] = useState('');
    const [school, setSchool] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    // When component loads, set the initial state from userData
    useEffect(() => {
        if (userData) {
            setName(userData.name || '');
            setSchool(userData.school || '');
        }
    }, [userData]);

    // Handle text input changes
    const handleSaveChanges = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const userRef = doc(db, 'users', user.uid);
        try {
            await updateDoc(userRef, {
                name: name,
                school: school,
            });
            toast.success('Profile updated successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to update profile.');
        }
        setLoading(false);
    };

    // Handle file selection
    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    // Handle file upload
    const handlePictureUpload = async () => {
        if (!file) return toast.error('Please select a file first.');
        
        setUploading(true);
        const storageRef = ref(storage, `profilePics/${user.uid}`);
        
        try {
            await uploadBytes(storageRef, file);
            const photoURL = await getDownloadURL(storageRef);
            const userRef = doc(db, 'users', user.uid);
            await updateDoc(userRef, {
                photoURL: photoURL
            });

            toast.success('Profile picture updated!');
            setFile(null);
        } catch (err) {
            console.error(err);
            toast.error('Failed to upload picture.');
        }
        setUploading(false);
    };

    if (!userData) {
        return <Loader2 className="w-12 h-12 mx-auto text-green-600 animate-spin" />;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Your Profile</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 p-6 bg-white rounded-lg shadow-lg border border-gray-200 text-center">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Picture</h2>
                    {userData.photoURL ? (
                        <img 
                            src={userData.photoURL} 
                            alt="Profile" 
                            className="w-40 h-40 rounded-full mx-auto mb-4 object-cover" 
                        />
                    ) : (
                        <div className="w-40 h-40 rounded-full mx-auto mb-4 bg-green-100 flex items-center justify-center">
                            <User className="w-20 h-20 text-green-600" />
                        </div>
                    )}
                    
                    <input 
                        type="file" 
                        id="fileUpload"
                        accept="image/*"
                        onChange={handleFileChange} 
                        className="hidden"
                    />

                    <label 
                        htmlFor="fileUpload" 
                        className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-medium"
                    >
                        <UploadCloud className="w-5 h-5" />
                        Choose Image
                    </label>
                    
                    {file && <p className="text-sm text-gray-500 mt-2">Selected: {file.name}</p>}

                    <button
                        onClick={handlePictureUpload}
                        disabled={uploading || !file}
                        className="w-full mt-4 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 flex justify-center items-center"
                    >
                        {uploading ? <Loader2 className="animate-spin" /> : 'Upload Picture'}
                    </button>
                </div>

                <div className="lg:col-span-2 p-6 bg-white rounded-lg shadow-lg border border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Details</h2>
                    <form onSubmit={handleSaveChanges}>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-gray-700" htmlFor="email">
                                Email (cannot be changed)
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={userData.email}
                                disabled
                                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-gray-700" htmlFor="name">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block mb-2 font-medium text-gray-700" htmlFor="school">
                                School
                            </label>
                            <input
                                id="school"
                                type="text"
                                value={school}
                                onChange={(e) => setSchool(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 flex justify-center items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Save className="w-5 h-5" />}
                            Save Changes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}