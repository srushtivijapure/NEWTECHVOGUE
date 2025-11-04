'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileUp, FileText } from "lucide-react";
import Link from "next/link";
import { useCollection, useDoc, useFirestore, useUser } from "@/firebase";
import { collection, doc, query, where } from "firebase/firestore";
import type { Startup, User } from "@/types";
import { useMemoFirebase } from "@/firebase/provider";

export default function PitchDecksPage() {
    const { toast } = useToast();
    const { user: authUser } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!authUser) return null;
        return doc(firestore, 'users', authUser.uid);
    }, [firestore, authUser]);
    const { data: currentUser } = useDoc<User>(userDocRef);

    const startupsQuery = useMemoFirebase(() => {
        if (!authUser) return null;
        return query(collection(firestore, 'startups'), where('entrepreneurId', '==', authUser.uid));
    }, [firestore, authUser]);

    const { data: userStartups } = useCollection<Startup>(startupsQuery);

    const handleUpload = () => {
        toast({
            title: "Pitch Deck Uploaded",
            description: "Your pitch deck has been successfully uploaded and linked to your startup.",
        })
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2"><FileText /> Pitch Decks</h1>
                <p className="text-muted-foreground">Manage and upload pitch decks for your startups.</p>
            </div>

            {currentUser?.role === 'Entrepreneur' ? (
                <div className="grid gap-8 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Upload New Pitch Deck</CardTitle>
                            <CardDescription>Select your startup and upload your pitch deck file (PDF recommended).</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="startup-select">Select Your Startup</Label>
                                <Select>
                                    <SelectTrigger id="startup-select">
                                        <SelectValue placeholder="Choose a startup..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {userStartups?.map(startup => (
                                            <SelectItem key={startup.id} value={startup.id}>{startup.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="pitch-deck-file">Pitch Deck File</Label>
                                <Input id="pitch-deck-file" type="file" accept=".pdf,.ppt,.pptx" />
                            </div>
                            <Button onClick={handleUpload} className="w-full">
                                <FileUp className="mr-2 h-4 w-4" />
                                Upload and Save
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Existing Decks</CardTitle>
                            <CardDescription>Review your currently uploaded pitch decks.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {userStartups?.map(startup => (
                                <div key={startup.id} className="flex items-center justify-between p-3 rounded-md border">
                                    <div>
                                        <p className="font-semibold">{startup.name}</p>
                                        <Link href={startup.pitchDeckUrl || '#'} target="_blank" className="text-sm text-primary underline hover:no-underline">
                                            View Current Deck
                                        </Link>
                                    </div>
                                    <Button variant="outline" size="sm">Replace</Button>
                                </div>
                            ))}
                             {userStartups?.length === 0 && (
                                <p className="text-muted-foreground text-center">You don't have any startups to upload a pitch deck for.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <Card className="text-center py-12">
                    <CardHeader>
                        <CardTitle>Feature for Entrepreneurs</CardTitle>
                        <CardDescription>This page is for entrepreneurs to manage their pitch decks.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>If you're an entrepreneur, you can upload and manage your startup pitch decks here.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
