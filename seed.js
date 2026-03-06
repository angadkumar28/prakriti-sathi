import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, writeBatch } from 'firebase/firestore';

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const newChallenges = [
    {
        title: "Recycle Rookie",
        description: "Learn the basics of recycling! Correctly sort one bag of mixed recyclables (paper, plastic, glass) and upload a photo of your sorted bins.",
        points: 50
    },
    {
        title: "ClimateAction",
        description: "Calculate your personal carbon footprint using an online calculator. Submit a screenshot of your results and list one new habit you'll start to reduce it.",
        points: 75
    }
];

async function seedChallenges() {
    const challengesCol = collection(db, 'challenges');
    const batch = writeBatch(db);

    console.log("Starting to seed new challenges...");

    newChallenges.forEach((challenge) => {
        const docRef = doc(challengesCol); 
        batch.set(docRef, challenge);
        console.log(` -> Queued challenge: ${challenge.title}`);
    });


    await batch.commit();
    console.log("\nSuccess! All new challenges have been added to the database.");
}
seedChallenges().then(() => {
    console.log("Seeding complete. Exiting script.");
    process.exit(0); 
}).catch((error) => {
    console.error("Error seeding challenges:", error);
    process.exit(1);
});