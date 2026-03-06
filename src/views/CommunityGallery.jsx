import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, storage } from '../firebase/config';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { toast } from 'react-hot-toast';
import { Loader2, UploadCloud, Send } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';

export default function CommunityGallery() {
    const { user, userData } = useAuth();
    const [file, setFile] = useState(null);
    const [caption, setCaption] = useState('');
    const [loading, setLoading] = useState(false);
    const [galleryImages, setGalleryImages] = useState([]);
    const [galleryLoading, setGalleryLoading] = useState(true);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please select a file to upload.");
            return;
        }
        if (!caption) {
            toast.error("Please add a caption.");
            return;
        }

        setLoading(true);

        try {
            const storageRef = ref(storage, `userUploads/${Date.now()}_${file.name}`);
            const uploadTask = await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(uploadTask.ref);

            await addDoc(collection(db, 'communityUploads'), {
                imageUrl: downloadURL,
                caption: caption,
                userName: userData.name,
                userId: user.uid,
                createdAt: serverTimestamp()
            });

            toast.success("Image uploaded!");
            setFile(null);
            setCaption('');

        } catch (err) {
            console.error("Upload Error:", err);
            toast.error("Failed to upload image. (Check storage rules?)");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setGalleryLoading(true);
        const q = query(collection(db, 'communityUploads'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const images = [];
            querySnapshot.forEach((doc) => {
                images.push({ id: doc.id, ...doc.data() });
            });
            setGalleryImages(images);
            setGalleryLoading(false);
        }, (err) => {
            console.error("Gallery Fetch Error:", err);
            toast.error("Failed to load community images.");
            setGalleryLoading(false);
        });

        return () => unsubscribe();
    }, []);


    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Community Gallery</h1>
            
            <form onSubmit={handleUpload} className="p-6 bg-white rounded-lg shadow-lg border border-gray-200 mb-12">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Share Your Eco-Action!</h2>
                
                <div className="mb-4">
                    <label className="block mb-2 font-medium text-gray-700" htmlFor="caption">
                        Add a caption
                    </label>
                    <input
                        id="caption"
                        type="text"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="e.g., 'Just planted a new tree!'"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-2 font-medium text-gray-700" htmlFor="file-upload">
                        Upload a photo
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="w-full text-sm text-gray-500
                                   file:mr-4 file:py-2 file:px-4
                                   file:rounded-full file:border-0
                                   file:text-sm file:font-semibold
                                   file:bg-green-100 file:text-green-700
                                   hover:file:bg-green-200"
                    />
                    {file && <p className="text-sm text-gray-600 mt-2">Selected: {file.name}</p>}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300 disabled:bg-gray-400 flex justify-center items-center gap-2"
                >
                    {loading ? (
                        <Loader2 className="animate-spin" />
                    ) : (
                        <Send className="w-5 h-5" />
                    )}
                    <span>{loading ? 'Uploading...' : 'Share Now'}</span>
                </button>
            </form>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">See What Others Are Doing</h2>
            
            {galleryLoading ? (
                <LoadingScreen message="Loading Gallery..." />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                            <img 
                                src={image.imageUrl} 
                                alt={image.caption} 
                                className="w-full h-56 object-cover" 
                            />
                            <div className="p-4">
                                <p className="font-medium text-gray-800">{image.caption}</p>
                                <p className="text-sm text-gray-500 mt-1">By: {image.userName}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            {galleryImages.length === 0 && !galleryLoading && (
                <p className="text-center text-gray-600">No images shared yet. Be the first!</p>
            )}

        </div>
    );
}