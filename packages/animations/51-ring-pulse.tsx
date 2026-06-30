import { RingPulse } from "@/components/animations/loading/ring-pulse"
import { Glass } from "@/components/animations/surface/glass"

/** animate-ring-pulse — concentric rings expand outward from a center dot. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-6 rounded-xl p-8">
            <RingPulse size={16} />
            <span className="text-xs font-medium text-muted-foreground">
                Finding devices
            </span>
        </Glass>
    )
}
