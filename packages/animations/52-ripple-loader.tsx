import { RippleLoader } from "@/components/animations/loading/ripple-loader"
import { Glass } from "@/components/animations/surface/glass"

/** animate-ripple-loader — a core circle emits repeating ripple rings. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-6 rounded-xl p-8">
            <RippleLoader size={18} />
            <span className="text-xs font-medium text-muted-foreground">
                Broadcasting
            </span>
        </Glass>
    )
}
