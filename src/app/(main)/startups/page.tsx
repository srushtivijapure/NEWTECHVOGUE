'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, ArrowUpRight } from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import type { Startup } from "@/types";
import { useMemoFirebase } from "@/firebase/provider";

export default function StartupsPage() {
  const firestore = useFirestore();

  const startupsQuery = useMemoFirebase(() => {
    return collection(firestore, 'startups');
  }, [firestore]);

  const { data: startups } = useCollection<Startup>(startupsQuery);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Discover Startups</h1>
        <p className="text-muted-foreground">Browse and connect with innovative startups from various industries.</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name or tag..."
              className="w-full pl-8"
            />
        </div>
        <div className="flex gap-4">
            <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by Industry" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                </SelectContent>
            </Select>
             <Select>
                <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Filter by Funding Stage" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Stages</SelectItem>
                    <SelectItem value="seeking">Seeking Investment</SelectItem>
                    <SelectItem value="funded">Funded</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {startups?.map(startup => (
          <Card key={startup.id} className="flex flex-col">
            <CardHeader className="flex-row items-start gap-4">
              <Image src={startup.logoUrl} alt={startup.name} width={64} height={64} className="rounded-lg aspect-square object-cover" data-ai-hint="abstract logo" />
              <div>
                <CardTitle>{startup.name}</CardTitle>
                <Badge variant="outline" className="mt-1">{startup.industry}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
                <CardDescription className="mb-4 line-clamp-3 flex-1">{startup.description}</CardDescription>
                <div className="flex flex-wrap gap-1 mb-4">
                    {startup.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
                <Button asChild className="w-full mt-auto">
                  <Link href={`/startups/${startup.id}`}>View Details <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
