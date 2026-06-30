import { Grid } from "@/components/animations/loading/grid"
import { Glass } from "@/components/animations/surface/glass"

/** animate-grid-loader — a 3x3 grid of squares pulsing in a staggered wave. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <Grid size={10} />
            <span className="text-xs font-medium text-muted-foreground">
                Loading modules
            </span>
        </Glass>
    )
}
