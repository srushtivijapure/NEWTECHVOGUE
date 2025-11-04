'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Upload, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useDoc, useUser } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { doc } from "firebase/firestore";
import type { User } from "@/types";
import { useMemoFirebase } from "@/firebase/provider";


type VerificationStatus = 'unverified' | 'pending' | 'verified';

export default function VerificationPage() {
    const { toast } = useToast();
    const { user: authUser } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!authUser) return null;
        return doc(firestore, 'users', authUser.uid);
    }, [firestore, authUser]);
    
    const { data: currentUser } = useDoc<User>(userDocRef);
    
    // Simulate verification status
    const [idStatus, setIdStatus] = useState<VerificationStatus>(currentUser?.isVerified ? 'verified' : 'unverified');
    const [startupStatus, setStartupStatus] = useState<VerificationStatus>('unverified');
    const [isIdSubmitting, setIsIdSubmitting] = useState(false);
    const [isStartupSubmitting, setIsStartupSubmitting] = useState(false);

    const handleIdSubmit = () => {
        setIsIdSubmitting(true);
        setTimeout(() => {
            setIdStatus('pending');
            setIsIdSubmitting(false);
            toast({
                title: "ID Verification Submitted",
                description: "Your documents have been submitted for review. This may take up to 24 hours.",
            });
        }, 1500);
    };

    const handleStartupSubmit = () => {
        setIsStartupSubmitting(true);
        setTimeout(() => {
            setStartupStatus('pending');
            setIsStartupSubmitting(false);
            toast({
                title: "Startup Validation Submitted",
                description: "Your startup details have been submitted for validation against the MCA database.",
            });
        }, 1500);
    }

    const renderStatusBadge = (status: VerificationStatus) => {
        switch (status) {
            case 'verified':
                return <div className="flex items-center gap-2 text-green-600"><CheckCircle className="h-5 w-5" /> Verified</div>;
            case 'pending':
                return <div className="flex items-center gap-2 text-yellow-600"><Loader2 className="h-5 w-5 animate-spin" /> Pending Review</div>;
            case 'unverified':
                return <div className="flex items-center gap-2 text-red-600"><AlertCircle className="h-5 w-5" /> Unverified</div>;
        }
    };
    
    if (!currentUser) {
        return <div>Loading...</div>;
    }


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-2"><ShieldCheck/> Verification Center</h1>
                <p className="text-muted-foreground">Verify your identity and startup to gain trust in the community.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Identity Verification (eKYC)</CardTitle>
                        <CardDescription>Verify your identity to get a "Verified" badge on your profile.</CardDescription>
                        <div className="pt-2 font-semibold">{renderStatusBadge(idStatus)}</div>
                    </CardHeader>
                    {idStatus !== 'verified' && (
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="id-doc">Upload Government ID</Label>
                                <Input id="id-doc" type="file" accept="image/*,.pdf" />
                                <p className="text-xs text-muted-foreground">e.g., Aadhar Card, Passport, Driver's License.</p>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="selfie">Upload a Selfie</Label>
                                <Input id="selfie" type="file" accept="image/*" />
                                <p className="text-xs text-muted-foreground">Make sure your face is clearly visible.</p>
                            </div>
                            <Button onClick={handleIdSubmit} disabled={isIdSubmitting || idStatus === 'pending'} className="w-full">
                                {isIdSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                                Submit for Verification
                            </Button>
                        </CardContent>
                    )}
                </Card>

                 {currentUser.role === 'Entrepreneur' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Startup Validation</CardTitle>
                            <CardDescription>Validate your startup against the MCA (Ministry of Corporate Affairs) database.</CardDescription>
                             <div className="pt-2 font-semibold">{renderStatusBadge(startupStatus)}</div>
                        </CardHeader>
                        {startupStatus !== 'verified' && (
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="cin">Corporate Identification Number (CIN)</Label>
                                    <Input id="cin" placeholder="e.g., U72200MH2015PTC261895" />
                                </div>
                                <Button onClick={handleStartupSubmit} disabled={isStartupSubmitting || startupStatus === 'pending'} className="w-full">
                                    {isStartupSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                                    Validate Startup
                                </Button>
                            </CardContent>
                        )}
                    </Card>
                 )}
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Why get verified?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" /> <strong>Increased Trust:</strong> A verification badge signals to others that your profile is authentic.</p>
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" /> <strong>Higher Visibility:</strong> Verified profiles and startups may rank higher in search results.</p>
                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" /> <strong>Access to Premium Features:</strong> Some features may only be available to verified users in the future.</p>
                </CardContent>
            </Card>
        </div>
    );
}
