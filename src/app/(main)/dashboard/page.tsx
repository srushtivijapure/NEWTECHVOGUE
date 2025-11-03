import EntrepreneurDashboard from "@/components/dashboard/entrepreneur-dashboard"
import FreelancerDashboard from "@/components/dashboard/freelancer-dashboard"
import InvestorDashboard from "@/components/dashboard/investor-dashboard"
import { getCurrentUser } from "@/lib/data"

export default function DashboardPage() {
  const user = getCurrentUser()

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
