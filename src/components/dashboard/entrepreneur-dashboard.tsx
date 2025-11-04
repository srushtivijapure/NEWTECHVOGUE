'use client';
import type { User, Startup } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, UserCheck } from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";

export default function EntrepreneurDashboard({ user }: { user: User }) {
  const firestore = useFirestore();

  const startupsQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'startups'), where('entrepreneurId', '==', user.id));
  }, [firestore, user.id]);
  const { data: userStartups } = useCollection<Startup>(startupsQuery);

  const investorsQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'users'), where('role', '==', 'Investor'), limit(3));
  }, [firestore]);
  const { data: investors } = useCollection<User>(investorsQuery);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {userStartups?.map(startup => (
        <Card key={startup.id} className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle className="font-headline text-2xl">{startup.name}</CardTitle>
              <CardDescription>{startup.description}</CardDescription>
            </div>
            <Button asChild variant="outline" size="sm">
                <Link href={`/startups/${startup.id}`}>View<ArrowUpRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-sm font-medium text-muted-foreground">Funding Progress</h3>
                    <span className="font-semibold text-lg text-primary">${startup.funding.raised.toLocaleString()} / ${startup.funding.target.toLocaleString()}</span>
                </div>
                <Progress value={(startup.funding.raised / startup.funding.target) * 100} className="h-3" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">Funding Stage</h3>
                <Badge variant={startup.funding.status === 'Funded' ? "default" : "secondary"}>{startup.funding.status}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Investor Connections</CardTitle>
          <CardDescription>Investors interested in your industry.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {investors?.map(investor => (
            <div key={investor.id} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={investor.avatarUrl} />
                <AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{investor.name}</p>
                <p className="text-sm text-muted-foreground">{investor.industry}</p>
              </div>
               {investor.isVerified && <UserCheck className="ml-auto h-5 w-5 text-primary" />}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Collaborator Requests</CardTitle>
          <CardDescription>Freelancers who want to join your team.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/u3/40/40" />
                <AvatarFallback>CB</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">Charlie Brown</p>
                <p className="text-sm text-muted-foreground">Applied for UI/UX Designer</p>
              </div>
              <Button size="sm" className="ml-auto">Review</Button>
            </div>
             <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/u8/40/40" />
                <AvatarFallback>HM</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">Hannah Montana</p>
                <p className="text-sm text-muted-foreground">Applied for Content Writer</p>
              </div>
              <Button size="sm" className="ml-auto">Review</Button>
            </div>
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><CheckCircle2/>Milestone Updates</CardTitle>
            <CardDescription>Track and update your project milestones.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">"Beta Launch" milestone is due in 2 weeks.</p>
            <Button className="w-full">Update Milestones</Button>
          </CardContent>
      </Card>
    </div>
  )
}
