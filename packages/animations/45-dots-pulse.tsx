import { DotsPulse } from "@/components/animations/loading/dots-pulse"
import { Glass } from "@/components/animations/surface/glass"

/** animate-dots-pulse — three dots scale and fade in a staggered pulse. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <DotsPulse size={12} />
            <span className="text-xs font-medium text-muted-foreground">
                Thinking
            </span>
        </Glass>
    )
}
