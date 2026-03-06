import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where, updateDoc } from 'firebase/firestore';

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

const quizData = {
    "Intro to Waste Management": [
        {
            question: "What is the first 'R' in the 3 R's of waste management?",
            options: ["Recycle", "Reduce", "Reuse", "Replant"],
            correctAnswer: 1
        },
        {
            question: "What is composting?",
            options: ["Melting plastic", "A way to burn trash", "Decomposing organic waste", "Filtering water"],
            correctAnswer: 2
        },
        {
            question: "Which of these is a single-use plastic?",
            options: ["A metal water bottle", "A glass jar", "A plastic straw", "A ceramic plate"],
            correctAnswer: 2
        }
    ],
    "The Power of Water Conservation": [
        {
            question: "What percentage of Earth's water is fresh, accessible water?",
            options: ["About 50%", "About 25%", "About 10%", "Less than 1%"],
            correctAnswer: 3
        },
        {
            question: "Which of these actions saves the MOST water at home?",
            options: ["Drinking water", "Watering plants at noon", "Fixing a leaky tap", "Washing one shirt"],
            correctAnswer: 2
        },
        {
            question: "What is 'water conservation'?",
            options: ["The act of cleaning water", "The study of oceans", "The practice of using water efficiently", "Building dams"],
            correctAnswer: 2
        }
    ],
    "Energy Saving 101": [
        {
            question: "Which of these is a renewable energy source?",
            options: ["Coal", "Natural Gas", "Oil", "Solar Power"],
            correctAnswer: 3
        },
        {
            question: "What is 'vampire power'?",
            options: ["Energy from bats", "Electricity used by devices when they are off", "A type of battery", "Solar power at night"],
            correctAnswer: 1
        },
        {
            question: "Which type of light bulb is the most energy-efficient?",
            options: ["Incandescent", "Halogen", "LED", "Fluorescent"],
            correctAnswer: 2
        }
    ],
    "Understanding Climate Change": [
        {
            question: "What is the primary cause of recent climate change?",
            options: ["Volcanic eruptions", "The sun getting hotter", "Human activities", "Natural-Earth cycles"],
            correctAnswer: 2
        },
        {
            question: "Which gas is the most significant greenhouse gas?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide (CO2)", "Helium"],
            correctAnswer: 2
        },
        {
            question: "What is a 'carbon footprint'?",
            options: ["A fossil", "The amount of carbon an individual or entity produces", "A type of shoe", "A forest"],
            correctAnswer: 1
        }
    ],
    "Exploring Biodiversity": [
        {
            question: "What is 'biodiversity'?",
            options: ["A type of recycling", "The variety of life on Earth", "A biography", "A new-energy source"],
            correctAnswer: 1
        },
        {
            question: "What is the biggest threat to biodiversity?",
            options: ["Loud noises", "Habitat loss", "Too many parks", "Planting trees"],
            correctAnswer: 1
        },
        {
            question: "What is an 'endangered species'?",
            options: ["A dangerous animal", "A species at high risk of extinction", "A new species", "A farm animal"],
            correctAnswer: 1
        }
    ]
};

// --- Update Function ---
async function updateModulesWithQuizzes() {
    const modulesCol = collection(db, 'modules');
    console.log('Connecting to database and fetching modules...');

    try {
        const querySnapshot = await getDocs(modulesCol);
        let updatedCount = 0;

        for (const doc of querySnapshot.docs) {
            const module = doc.data();
            const quiz = quizData[module.title];

            if (quiz) {
                await updateDoc(doc.ref, {
                    quiz: quiz
                });
                console.log(`Updated module: "${module.title}"`);
                updatedCount++;
            } else {
                console.log(`Skipped module (no quiz data): "${module.title}"`);
            }
        }

        console.log('--------------------');
        console.log(`Update complete. ${updatedCount} modules updated with quizzes.`);
        process.exit(0);
    } catch (e) {
        console.error("Error updating documents: ", e);
        process.exit(1);
    }
}

updateModulesWithQuizzes();