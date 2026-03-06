import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, onSnapshot, collection, query, orderBy, runTransaction, getDoc } from 'firebase/firestore';
import { Recycle, Droplet, Sun, Globe, Sprout, Leaf } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';
import Modal from '../components/Modal';
import ModuleCard from '../components/ModuleCard';
import ModuleModalContent from '../components/ModuleModalContent';

export default function Modules() {
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, userData } = useAuth();
    const [selectedModule, setSelectedModule] = useState(null);

    useEffect(() => {
        const q = query(collection(db, 'modules'), orderBy('title'));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const modulesData = [];
            querySnapshot.forEach((doc) => {
                modulesData.push({ id: doc.id, ...doc.data() });
            });
            setModules(modulesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleCompleteModule = async (moduleId) => {
        if (!user) return;
        const userRef = doc(db, 'users', user.uid);

        try {
            await runTransaction(db, async (transaction) => {
                const userDoc = await transaction.get(userRef);
                if (!userDoc.exists()) {
                    throw "User document does not exist!";
                }
                
                const moduleDoc = await transaction.get(doc(db, 'modules', moduleId));
                if (!moduleDoc.exists()) {
                    throw "Module document does not exist!";
                }

                const newPoints = (userDoc.data().points || 0) + moduleDoc.data().points;
                const completedModules = userDoc.data().completedModules || [];
                
                if (!completedModules.includes(moduleId)) {
                    transaction.update(userRef, { 
                        points: newPoints,
                        completedModules: [...completedModules, moduleId]
                    });
                }
            });
            setSelectedModule(null);
            
        } catch (e) {
            console.error("Transaction failed: ", e);
        }
    };
    
    const iconMap = {
        "Waste": Recycle,
        "Water": Droplet,
        "Energy": Sun,
        "Climate": Globe,
        "Biodiversity": Sprout,
        "default": Leaf
    };
    const getIcon = (title) => {
        for (const key in iconMap) {
            if (title.includes(key)) return iconMap[key];
        }
        return iconMap.default;
    };

    if (loading) return <LoadingScreen message="Loading Modules..." />;

    const completedModules = userData?.completedModules || [];

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-800 mb-8">Learning Modules</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map(module => (
                    <ModuleCard
                        key={module.id}
                        module={module}
                        icon={getIcon(module.title)}
                        isCompleted={completedModules.includes(module.id)}
                        onSelect={() => setSelectedModule(module)}
                    />
                ))}
            </div>
            
            {selectedModule && (
                <Modal onClose={() => setSelectedModule(null)}>
                    <ModuleModalContent 
                        module={selectedModule} 
                        icon={getIcon(selectedModule.title)}
                        isCompleted={completedModules.includes(selectedModule.id)}
                        onComplete={handleCompleteModule}
                    />
                </Modal>
            )}
        </div>
    );
}