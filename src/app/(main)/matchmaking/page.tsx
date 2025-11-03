import MatchmakingClient from "@/components/matchmaking-client";

export default function MatchmakingPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">AI-Powered Skill Match</h1>
                <p className="text-muted-foreground">Discover the best connections based on your profile, skills, and interests.</p>
            </div>
            <MatchmakingClient />
        </div>
    )
}
