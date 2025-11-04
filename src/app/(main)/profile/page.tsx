'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserCheck, Edit, DollarSign, Briefcase, MapPin, Target, Sparkles, Building } from "lucide-react";
import { useDoc, useUser } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { useMemoFirebase } from "@/firebase/provider";
import { doc } from "firebase/firestore";
import type { User } from "@/types";

export default function ProfilePage() {
    const { user: authUser } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!authUser) return null;
        return doc(firestore, 'users', authUser.uid);
    }, [firestore, authUser]);

    const { data: user } = useDoc<User>(userDocRef);

    if (!user) {
        return <div>Loading profile...</div>;
    }

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <Avatar className="h-24 w-24 border-4 border-primary/50">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center gap-4">
                            <CardTitle className="text-4xl font-headline">{user.name}</CardTitle>
                             {user.isVerified && <UserCheck className="h-7 w-7 text-primary" />}
                        </div>
                        <CardDescription className="text-lg mt-1">{user.role} in <span className="font-semibold text-primary">{user.industry}</span></CardDescription>
                         <div className="flex flex-wrap gap-2 mt-4">
                            {user.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                        </div>
                    </div>
                    <Button variant="outline"><Edit className="mr-2 h-4 w-4"/>Edit Profile</Button>
                </CardHeader>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    {user.role === 'Entrepreneur' && user.profile.startupIdea && (
                         <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><Sparkles/>Startup Idea</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-lg italic">&quot;{user.profile.startupIdea}&quot;</p>
                                <div className="mt-4 grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2 text-muted-foreground"><Target/> <span className="font-medium text-foreground">Goals:</span> {user.profile.goals}</div>
                                    <div className="flex items-center gap-2 text-muted-foreground"><DollarSign/> <span className="font-medium text-foreground">Needs:</span> ${user.profile.fundingNeeds?.toLocaleString()}</div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                    {user.role === 'Investor' && (
                         <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><DollarSign/>Investment Focus</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2 mb-2"><Building/>Preferred Industries</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {user.profile.preferredIndustries?.map(industry => <Badge key={industry} variant="secondary">{industry}</Badge>)}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2 mb-2"><DollarSign/>Investment Range</h4>
                                    <p className="text-lg font-mono text-primary">${user.profile.investmentRange?.min.toLocaleString()} - ${user.profile.investmentRange?.max.toLocaleString()}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2 mb-2"><MapPin/>Location</h4>
                                    <p>{user.profile.location}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                     {user.role === 'Freelancer' && (
                         <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><Briefcase/>Professional Details</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-semibold mb-2">Hourly Rate</h4>
                                    <p className="text-2xl font-mono text-primary">${user.profile.hourlyRate}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold mb-2">Availability</h4>
                                    <Badge className="text-base">{user.profile.availability}</Badge>
                                 </div>
                                <div className="col-span-2">
                                    <h4 className="font-semibold mb-2">Portfolio</h4>
                                    <a href={user.profile.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">{user.profile.portfolioUrl}</a>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}
