'use client';
import type { User, Startup } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Check, Search } from "lucide-react";
import Image from "next/image";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";

export default function FreelancerDashboard({ user }: { user: User }) {
  const firestore = useFirestore();

  const openRolesQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'startups'), where('requiredRoles', '!=', []), limit(3));
  }, [firestore]);

  const { data: startupsWithOpenRoles } = useCollection<Startup>(openRolesQuery);

  const openRoles = startupsWithOpenRoles?.flatMap(s => s.requiredRoles.map(role => ({ ...s, requiredRole: role.role, roleDescription: role.description })))
                            .filter(s => s.requiredRoles.length > 0);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Search/>Browse Open Roles</CardTitle>
          <CardDescription>Find startups looking for your skills.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {openRoles?.map(startup => (
            <Card key={`${startup.id}-${startup.requiredRole}`}>
                <CardHeader>
                    <CardTitle className="text-lg">{startup.requiredRole}</CardTitle>
                    <div className="flex items-center gap-2">
                        <Image src={startup.logoUrl} alt={startup.name} width={24} height={24} className="rounded-full" data-ai-hint="abstract logo" />
                        <span className="font-medium">{startup.name}</span>
                    </div>
                </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{startup.roleDescription}</p>
                <Button className="w-full">Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Briefcase/>Accepted Collaborations</CardTitle>
            <CardDescription>Your current projects and teams.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center">
                <div>
                    <p className="font-medium">UI/UX Designer at FinTech AI</p>
                    <Badge variant="secondary">In Progress</Badge>
                </div>
                <Button size="sm" variant="outline" className="ml-auto" asChild>
                    <Link href={`/startups/startup-1`}>View</Link>
                </Button>
            </div>
             <div className="flex items-center">
                <div>
                    <p className="font-medium text-muted-foreground">Marketing at EcoWear</p>
                    <Badge>Completed</Badge>
                </div>
                <Button size="sm" variant="ghost" className="ml-auto" disabled>
                    <Check className="h-4 w-4 mr-2"/>Done
                </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Profile & Availability</CardTitle>
                <CardDescription>Keep your skills and availability up to date.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <p className="font-medium">Availability</p>
                    <Badge variant="default">{user.profile.availability}</Badge>
                </div>
                 <div className="flex justify-between items-center">
                    <p className="font-medium">Hourly Rate</p>
                    <p className="font-semibold text-primary">${user.profile.hourlyRate}</p>
                </div>
                <Button className="w-full" asChild>
                    <Link href="/profile">Edit Profile <ArrowUpRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
