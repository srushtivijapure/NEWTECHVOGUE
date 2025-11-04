'use client';
import type { User, Startup } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpRight, Filter, TrendingUp, CheckCircle } from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";

export default function InvestorDashboard({ user }: { user: User }) {
  const firestore = useFirestore();
  
  const potentialInvestmentsQuery = useMemoFirebase(() => {
    if (!user.profile.preferredIndustries || user.profile.preferredIndustries.length === 0) return null;
    return query(
      collection(firestore, 'startups'), 
      where('funding.status', '==', 'Seeking Investment'), 
      where('industry', 'in', user.profile.preferredIndustries),
      limit(2)
    );
  }, [firestore, user.profile.preferredIndustries]);

  const { data: potentialInvestments } = useCollection<Startup>(potentialInvestmentsQuery);


  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline">Browse Startups</CardTitle>
            <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select defaultValue="technology">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by industry" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="fashion">Fashion</SelectItem>
                        <SelectItem value="food">Food</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
          <CardDescription>Find startups matching your investment criteria.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          {potentialInvestments?.map(startup => (
            <Card key={startup.id}>
              <CardHeader className="flex-row items-start gap-4">
                 <Image src={startup.logoUrl} alt={startup.name} width={64} height={64} className="rounded-lg aspect-square object-cover" data-ai-hint="abstract logo" />
                <div>
                  <CardTitle>{startup.name}</CardTitle>
                  <Badge variant="outline" className="mt-1">{startup.industry}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{startup.description}</p>
                <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-sm font-medium">Funding</h3>
                    <span className="font-semibold text-primary">${startup.funding.raised.toLocaleString()} / ${startup.funding.target.toLocaleString()}</span>
                </div>
                <Progress value={(startup.funding.raised / startup.funding.target) * 100} className="h-2" />
                <Button asChild className="w-full mt-4">
                  <Link href={`/startups/${startup.id}`}>View Details <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><TrendingUp/>Portfolio Overview</CardTitle>
                <CardDescription>Manage your pledged amounts and track progress.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between">
                    <p className="font-medium">EcoWear</p>
                    <p className="text-primary font-semibold">$50,000 Pledged</p>
                </div>
                <div className="flex justify-between">
                    <p className="font-medium">FinTech AI</p>
                    <p className="text-primary font-semibold">$20,000 Pledged</p>
                </div>
                <Button variant="outline" className="w-full">Manage Portfolio</Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><CheckCircle/>Verify Milestones</CardTitle>
                <CardDescription>Review and verify progress from startups you've funded.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center">
                    <div>
                        <p className="font-medium">FinTech AI - "Prototype V1"</p>
                        <p className="text-sm text-muted-foreground">Submitted for verification.</p>
                    </div>
                    <Button size="sm" className="ml-auto">Verify</Button>
                </div>
            </CardContent>
        </Card>
      </div>

    </div>
  )
}
