import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold font-headline text-primary", className)}>
      <Sparkles className="h-5 w-5" />
      <span>NexusBloom</span>
    </div>
  )
}
