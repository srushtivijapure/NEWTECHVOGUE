'use client'
import EntrepreneurDashboard from "@/components/dashboard/entrepreneur-dashboard"
import FreelancerDashboard from "@/components/dashboard/freelancer-dashboard"
import InvestorDashboard from "@/components/dashboard/investor-dashboard"
import { useDoc, useUser } from "@/firebase"
import { useMemoFirebase } from "@/firebase/provider"
import { useFirestore } from "@/firebase/provider"
import { doc } from "firebase/firestore"
import type { User } from "@/types"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const { user: authUser, isUserLoading: isAuthUserLoading } = useUser()
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
      if (!authUser) return null;
      return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  const { data: user, isLoading: isUserDocLoading } = useDoc<User>(userDocRef);

  if (isAuthUserLoading || isUserDocLoading || !user) {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <Skeleton className="h-10 w-1/2 mb-2" />
                <Skeleton className="h-4 w-3/4" />
            </div>
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-64 lg:col-span-2" />
                <Skeleton className="h-64" />
                <Skeleton className="h-64" />
                <Skeleton className="h-48" />
             </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here&apos;s a summary of your activity on NexusBloom.</p>
      </div>

      {user.role === 'Entrepreneur' && <EntrepreneurDashboard user={user} />}
      {user.role === 'Investor' && <InvestorDashboard user={user} />}
      {user.role === 'Freelancer' && <FreelancerDashboard user={user} />}
    </div>
  )
}
