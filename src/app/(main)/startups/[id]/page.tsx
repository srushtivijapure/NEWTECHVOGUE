'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, CheckCircle, FileText, Lightbulb, Users, Video } from "lucide-react";
import { useDoc, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Startup, User } from "@/types";
import { useMemoFirebase } from "@/firebase/provider";

export default function StartupDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();

  const startupDocRef = useMemoFirebase(() => {
      return doc(firestore, 'startups', params.id);
  }, [firestore, params.id]);

  const { data: startup } = useDoc<Startup>(startupDocRef);

  const entrepreneurDocRef = useMemoFirebase(() => {
    if (!startup) return null;
    return doc(firestore, 'users', startup.entrepreneurId);
  }, [firestore, startup]);

  const { data: entrepreneur } = useDoc<User>(entrepreneurDocRef);
  
  if (!startup) {
    return <div>Loading...</div>; // Or a more sophisticated loading state
  }

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
            <Image src="https://picsum.photos/seed/hero-bg/1200/200" alt={`${startup.name} banner`} fill style={{ objectFit: 'cover' }} data-ai-hint="office workspace" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-end gap-4">
                <Image src={startup.logoUrl} alt={startup.name} width={96} height={96} className="rounded-xl border-4 border-card bg-card" data-ai-hint="abstract logo" />
                <div>
                    <h1 className="font-headline text-4xl font-bold text-white shadow-lg">{startup.name}</h1>
                    <p className="text-lg text-white/90 shadow-sm">{startup.vision}</p>
                </div>
            </div>
        </div>
        <CardContent className="pt-6">
             <div className="flex flex-wrap gap-2">
                <Badge variant="default" className="text-base">{startup.industry}</Badge>
                {startup.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
            </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="funding">Funding</TabsTrigger>
          <TabsTrigger value="roles">Open Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="font-headline">About {startup.name}</CardTitle></CardHeader>
                        <CardContent><p>{startup.description}</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="font-headline flex items-center gap-2"><Lightbulb/>The Idea</CardTitle></CardHeader>
                        <CardContent>
                            <p>{entrepreneur?.profile.startupIdea}</p>
                            <div className="flex gap-4 mt-4">
                               <Button variant="outline" asChild><a href={startup.pitchDeckUrl} target="_blank"><FileText className="mr-2 h-4 w-4" />View Pitch Deck</a></Button>
                               <Button variant="outline" asChild><a href={startup.videoPitchUrl} target="_blank"><Video className="mr-2 h-4 w-4" />Watch Video Pitch</a></Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card>
                       <CardHeader><CardTitle className="font-headline flex items-center gap-2"><Users/>The Team</CardTitle></CardHeader>
                       <CardContent>
                          <p className="mb-2"><span className="font-semibold">Founder:</span> {entrepreneur?.name}</p>
                          <p><span className="font-semibold">Team Size:</span> {startup.teamSize} members</p>
                       </CardContent>
                    </Card>
                </div>
            </div>
        </TabsContent>
        <TabsContent value="funding" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Funding Status</CardTitle>
                    <CardDescription>Current funding progress and goals.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                         <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-lg font-medium">Progress</h3>
                            <span className="font-semibold text-2xl text-primary">${startup.funding.raised.toLocaleString()} / ${startup.funding.target.toLocaleString()}</span>
                        </div>
                        <Progress value={(startup.funding.raised / startup.funding.target) * 100} className="h-4" />
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-medium">Status:</span>
                        <Badge className="text-base">{startup.funding.status}</Badge>
                    </div>
                     <Button size="lg" disabled={startup.funding.status !== 'Seeking Investment'}>Pledge Funds</Button>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="roles" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">We're Hiring!</CardTitle>
                    <CardDescription>Open positions to join our team.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {startup.requiredRoles.length > 0 ? startup.requiredRoles.map((role, i) => (
                         <Card key={i}>
                             <CardHeader className="flex-row justify-between items-start">
                                 <div>
                                    <CardTitle className="flex items-center gap-2"><Briefcase/>{role.role}</CardTitle>
                                    <CardDescription className="mt-2">{role.description}</CardDescription>
                                 </div>
                                 <Button>Apply Now</Button>
                             </CardHeader>
                         </Card>
                    )) : <p className="text-muted-foreground">There are currently no open roles.</p>}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
