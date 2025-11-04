"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { aiPoweredSkillMatch, AIPoweredSkillMatchOutput } from "@/ai/flows/ai-powered-skill-match";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Sparkles, UserCheck, Zap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { User } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { useCollection, useDoc, useFirestore, useUser } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { collection, doc } from "firebase/firestore";

const mapUserToProfile = (user: User) => {
    return {
        userId: user.id,
        role: user.role,
        industry: user.industry,
        skills: user.skills,
        fundingInterest: user.role === 'Investor' ? user.profile.preferredIndustries?.join(', ') : undefined,
        startupIdea: user.role === 'Entrepreneur' ? user.profile.startupIdea : undefined,
        investmentRange: user.role === 'Investor' ? `${user.profile.investmentRange?.min}-${user.profile.investmentRange?.max}` : undefined,
        portfolio: user.role === 'Freelancer' ? user.profile.portfolioUrl : undefined,
        availability: user.role === 'Freelancer' ? user.profile.availability : undefined,
    };
};

export default function MatchmakingClient() {
    const [isPending, startTransition] = useTransition();
    const [matches, setMatches] = useState<AIPoweredSkillMatchOutput>([]);
    const { toast } = useToast();
    const { user: authUser } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!authUser) return null;
        return doc(firestore, 'users', authUser.uid);
    }, [firestore, authUser]);
    const { data: currentUser } = useDoc<User>(userDocRef);

    const usersQuery = useMemoFirebase(() => {
        return collection(firestore, 'users');
    }, [firestore]);
    const { data: users } = useCollection<User>(usersQuery);

    const handleFindMatches = () => {
        if (!currentUser || !users) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "User data not loaded yet.",
            });
            return;
        }

        const otherUsers = users.filter(u => u.id !== currentUser.id);

        const input = {
            userProfile: mapUserToProfile(currentUser),
            otherUserProfiles: otherUsers.map(mapUserToProfile),
        };

        startTransition(async () => {
            try {
                const result = await aiPoweredSkillMatch(input);
                const sortedResults = result.sort((a, b) => b.matchScore - a.matchScore);
                setMatches(sortedResults);
            } catch (error) {
                console.error("AI Skill Match Error:", error);
                toast({
                    variant: "destructive",
                    title: "Error finding matches",
                    description: "The AI matchmaking service failed. Please try again later.",
                });
            }
        });
    };

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Find Your Connections</CardTitle>
                    <CardDescription>Click the button below to let our AI find the most relevant people for you in the network.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleFindMatches} disabled={isPending || !currentUser || !users} size="lg">
                        {isPending ? (
                            <>
                                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                <Zap className="mr-2 h-4 w-4" />
                                Find Matches
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            {(isPending || matches.length > 0) && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold font-headline mb-4">Top Matches</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {isPending ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <Card key={i}>
                                    <CardHeader className="flex-row gap-4 items-center">
                                        <Skeleton className="h-12 w-12 rounded-full" />
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-[150px]" />
                                            <Skeleton className="h-4 w-[100px]" />
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Skeleton className="h-4 w-full mb-2" />
                                        <Skeleton className="h-4 w-full mb-2" />
                                        <Skeleton className="h-4 w-3/4" />
                                    </CardContent>
                                    <CardFooter>
                                         <Skeleton className="h-10 w-[120px]" />
                                    </CardFooter>
                                </Card>
                            ))
                        ) : (
                            matches.map(match => {
                                const user = users?.find(u => u.id === match.userId);
                                if (!user) return null;
                                return (
                                    <Card key={match.userId} className="flex flex-col">
                                        <CardHeader className="flex-row gap-4 items-start">
                                            <Avatar className="h-12 w-12">
                                                <AvatarImage src={user.avatarUrl} alt={user.name} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <CardTitle className="text-lg">{user.name} {user.isVerified && <UserCheck className="inline h-5 w-5 text-primary" />}</CardTitle>
                                                <Badge variant="secondary">{user.role}</Badge>
                                            </div>
                                            <div className="ml-auto text-right">
                                                <div className="font-bold text-lg text-primary">{(match.matchScore * 100).toFixed(0)}%</div>
                                                <p className="text-xs text-muted-foreground">Match</p>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="flex-grow">
                                            <p className="text-sm text-muted-foreground italic">&quot;{match.matchReason}&quot;</p>
                                        </CardContent>
                                        <CardFooter>
                                            <Button className="w-full">Connect</Button>
                                        </CardFooter>
                                    </Card>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
