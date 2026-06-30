import { Pulse } from "@/components/animations/loading/pulse"
import { Glass } from "@/components/animations/surface/glass"

/** animate-pulse-loader — a single circular loader breathing between scales. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <Pulse size={44} />
            <span className="text-xs font-medium text-muted-foreground">
                Waiting for signal
            </span>
        </Glass>
    )
}
