import type { User, Startup, Collaboration, AppNotification } from '@/types';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'Entrepreneur',
    skills: ['Product Management', 'React', 'Node.js'],
    industry: 'Technology',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u1/200/200',
    profile: {
      startupIdea: 'AI-powered personal finance assistant.',
      pitchDeckUrl: '/placeholder.pdf',
      goals: 'Secure seed funding and launch beta.',
      fundingNeeds: 50000,
    },
  },
  {
    id: 'user-2',
    name: 'Bob Williams',
    email: 'bob@example.com',
    role: 'Investor',
    skills: ['Venture Capital', 'Fintech', 'SaaS'],
    industry: 'Finance',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u2/200/200',
    profile: {
      preferredIndustries: ['Technology', 'Finance'],
      investmentRange: { min: 50000, max: 250000 },
      location: 'New York, USA',
    },
  },
  {
    id: 'user-3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    role: 'Freelancer',
    skills: ['UI/UX Design', 'Figma', 'Webflow'],
    industry: 'Design',
    isVerified: false,
    avatarUrl: 'https://picsum.photos/seed/u3/200/200',
    profile: {
      portfolioUrl: 'https://charlie.design',
      hourlyRate: 75,
      availability: 'Part-time',
    },
  },
  {
    id: 'user-4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    role: 'Entrepreneur',
    skills: ['Marketing', 'Branding', 'Social Media'],
    industry: 'Fashion',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u4/200/200',
    profile: {
      startupIdea: 'Sustainable and ethical fashion marketplace.',
      pitchDeckUrl: '/placeholder.pdf',
      goals: 'Build a strong brand and online presence.',
      fundingNeeds: 75000,
    },
  },
  {
    id: 'user-5',
    name: 'Ethan Hunt',
    email: 'ethan@example.com',
    role: 'Investor',
    skills: ['Angel Investing', 'E-commerce', 'Logistics'],
    industry: 'Retail',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u5/200/200',
    profile: {
      preferredIndustries: ['Fashion', 'Food', 'Retail'],
      investmentRange: { min: 20000, max: 100000 },
      location: 'London, UK',
    },
  },
  {
    id: 'user-6',
    name: 'Fiona Glenanne',
    email: 'fiona@example.com',
    role: 'Freelancer',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    industry: 'Technology',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u6/200/200',
    profile: {
      portfolioUrl: 'https://fiona.dev',
      hourlyRate: 120,
      availability: 'Full-time',
    },
  },
  {
    id: 'user-7',
    name: 'George Costanza',
    email: 'george@example.com',
    role: 'Entrepreneur',
    skills: ['Sales', 'Business Development'],
    industry: 'Food',
    isVerified: false,
    avatarUrl: 'https://picsum.photos/seed/u7/200/200',
    profile: {
      startupIdea: 'Gourmet sandwich delivery service.',
      pitchDeckUrl: '/placeholder.pdf',
      goals: 'Expand to 5 cities in the first year.',
      fundingNeeds: 30000,
    },
  },
  {
    id: 'user-8',
    name: 'Hannah Montana',
    email: 'hannah@example.com',
    role: 'Freelancer',
    skills: ['Content Writing', 'SEO', 'Copywriting'],
    industry: 'Marketing',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/u8/200/200',
    profile: {
        portfolioUrl: 'https://hannah.writes',
        hourlyRate: 50,
        availability: 'Project-based',
    }
  }
];

export const startups: Startup[] = [
  {
    id: 'startup-1',
    entrepreneurId: 'user-1',
    name: 'FinTech AI',
    description: 'An AI-powered personal finance assistant to help users manage their money smarter.',
    industry: 'Technology',
    vision: 'To democratize financial wellness for everyone.',
    teamSize: 3,
    logoUrl: 'https://picsum.photos/seed/s1/400/300',
    videoPitchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    pitchDeckUrl: '/placeholder.pdf',
    tags: ['AI', 'Fintech', 'SaaS'],
    funding: {
      target: 50000,
      raised: 20000,
      status: 'Seeking Investment',
    },
    requiredRoles: [
      { role: 'UI/UX Designer', description: 'Need a designer to revamp our mobile app interface.' },
      { role: 'Marketing Specialist', description: 'Looking for help with our go-to-market strategy.' },
    ],
  },
  {
    id: 'startup-2',
    entrepreneurId: 'user-4',
    name: 'EcoWear',
    description: 'A marketplace for sustainable and ethically produced fashion.',
    industry: 'Fashion',
    vision: 'To make conscious consumerism the new standard in fashion.',
    teamSize: 5,
    logoUrl: 'https://picsum.photos/seed/s2/400/300',
    videoPitchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    pitchDeckUrl: '/placeholder.pdf',
    tags: ['E-commerce', 'Sustainability', 'Fashion'],
    funding: {
      target: 75000,
      raised: 75000,
      status: 'Funded',
    },
    requiredRoles: [],
  },
  {
    id: 'startup-3',
    entrepreneurId: 'user-7',
    name: 'Speedy Sandwiches',
    description: 'A delivery service focusing on high-quality, gourmet sandwiches made with fresh, local ingredients.',
    industry: 'Food',
    vision: 'To be the #1 gourmet sandwich provider in the state.',
    teamSize: 2,
    logoUrl: 'https://picsum.photos/seed/s3/400/300',
    videoPitchUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    pitchDeckUrl: '/placeholder.pdf',
    tags: ['Food Delivery', 'Local', 'Gourmet'],
    funding: {
      target: 30000,
      raised: 5000,
      status: 'Seeking Investment',
    },
    requiredRoles: [
        { role: 'Web Developer', description: 'Build and maintain our online ordering platform.' },
    ],
  },
];

export const collaborations: Collaboration[] = [
    {
        id: 'collab-1',
        startupId: 'startup-1',
        freelancerId: 'user-3',
        role: 'UI/UX Designer',
        status: 'In Progress',
    },
];

export const notifications: AppNotification[] = [
    {
        id: 'notif-1',
        userId: 'user-1',
        title: 'New Investor Interest!',
        description: 'Bob Williams has shown interest in funding FinTech AI.',
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        isRead: false,
    },
    {
        id: 'notif-2',
        userId: 'user-1',
        title: 'Milestone Verified',
        description: 'Your "Prototype V1" milestone has been verified by an investor.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        isRead: false,
    },
    {
        id: 'notif-3',
        userId: 'user-4',
        title: 'Funding Goal Reached!',
        description: 'Congratulations! EcoWear has been fully funded.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        isRead: true,
    },
    {
        id: 'notif-4',
        userId: 'user-3',
        title: 'Collaboration Accepted',
        description: 'You are now collaborating with FinTech AI as a UI/UX Designer.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        isRead: true,
    }
]

export const getNotificationsForUser = (userId: string) => {
    return notifications.filter(n => n.userId === userId).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

// Assume we are logged in as Alice, the entrepreneur
export const getCurrentUser = (): User => users.find(u => u.id === 'user-1')!;
