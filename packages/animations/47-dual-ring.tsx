import { DualRing } from "@/components/animations/loading/dual-ring"
import { Glass } from "@/components/animations/surface/glass"

/** animate-dual-ring — two nested arcs counter-rotate around a shared center. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <DualRing size={52} />
            <span className="text-xs font-medium text-muted-foreground">
                Authenticating
            </span>
        </Glass>
    )
}
