import { User, Startup, AppNotification, UserRole } from "@/types";
import { addDocumentNonBlocking } from "@/firebase";
import { collection, addDoc, setDoc, doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";


// This file contains helpers to seed the database with initial data.
// It is not meant to be used in production.

const defaultUser: Omit<User, 'id' | 'email' | 'name' | 'role' | 'industry'> = {
    skills: [],
    isVerified: false,
    avatarUrl: `https://picsum.photos/seed/${Math.random()}/200/200`,
    profile: {},
};

const defaultStartup: Omit<Startup, 'id' | 'name' | 'entrepreneurId' | 'description' | 'industry' | 'vision'> = {
    teamSize: 1,
    logoUrl: `https://picsum.photos/seed/${Math.random()}/400/300`,
    tags: [],
    funding: {
        target: 50000,
        raised: 0,
        status: 'Seeking Investment',
    },
    requiredRoles: [],
};


export const createInitialUser = (
    firestore: ReturnType<typeof useFirestore>,
    userId: string,
    user: { name: string, email: string, role: UserRole, industry: string }
) => {
    const userDoc = doc(firestore, 'users', userId);
    return setDoc(userDoc, {
        ...defaultUser,
        ...user,
    });
};

export const createInitialStartup = (
    firestore: ReturnType<typeof useFirestore>,
    startup: { name: string, entrepreneurId: string, description: string, industry: string, vision: string }
) => {
    const startupsCollection = collection(firestore, 'startups');
    return addDoc(startupsCollection, {
        ...defaultStartup,
        ...startup,
    });
};
