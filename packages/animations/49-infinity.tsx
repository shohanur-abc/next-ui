import { InfinityLoader } from "@/components/animations/loading/infinity"
import { Glass } from "@/components/animations/surface/glass"

/** animate-infinity-loader — a dot travels a continuous figure-eight path. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <InfinityLoader size={52} />
            <span className="text-xs font-medium text-muted-foreground">
                Continuous sync
            </span>
        </Glass>
    )
}
