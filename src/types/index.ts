import { Timestamp } from "firebase/firestore";

export type UserRole = 'Entrepreneur' | 'Investor' | 'Freelancer';

export type UserProfile = {
    // Entrepreneur
    startupIdea?: string;
    pitchDeckUrl?: string;
    goals?: string;
    fundingNeeds?: number;
    // Investor
    preferredIndustries?: string[];
    investmentRange?: { min: number; max: number };
    location?: string;
    // Freelancer
    portfolioUrl?: string;
    hourlyRate?: number;
    availability?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  industry: string;
  isVerified: boolean;
  avatarUrl: string;
  profile: UserProfile;
};

export type Startup = {
  id: string;
  entrepreneurId: string;
  name: string;
  description: string;
  industry: string;
  vision: string;
  teamSize: number;
  logoUrl: string;
  videoPitchUrl?: string;
  pitchDeckUrl?: string;
  tags: string[];
  funding: {
    target: number;
    raised: number;
    status: 'Draft' | 'Seeking Investment' | 'Approved' | 'Funded' | 'In Progress' | 'Completed';
  };
  requiredRoles: { role: string; description: string }[];
};

export type Collaboration = {
    id: string;
    startupId: string;
    freelancerId: string;
    role: string;
    status: 'Pending' | 'Accepted' | 'In Progress' | 'Completed' | 'Rejected';
};

export type AppNotification = {
    id: string;
    userId: string;
    title: string;
    description: string;
    timestamp: Timestamp;
    isRead: boolean;
};
