import { Bars } from "@/components/animations/loading/bars"
import { Glass } from "@/components/animations/surface/glass"

/** animate-bars — equalizer-style loading bars scaling in sequence. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <Bars height={36} width={6} />
            <span className="text-xs font-medium text-muted-foreground">
                Syncing audio
            </span>
        </Glass>
    )
}
