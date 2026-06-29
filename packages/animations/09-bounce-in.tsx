import { BounceIn } from "@/components/animations/entrance/bounce-in"
import { Glass } from "@/components/animations/surface/glass"

/** animate-bounce-in — a welcome card springing into view with overshoot. */
export default function Example() {
    return (
        <BounceIn asChild className="w-full max-w-sm">
            <Glass className="rounded-xl p-5 text-center shadow-sm" >
                <p className="text-2xl">👋</p>
                <p className="mt-1 font-heading font-semibold">
                    Welcome back, Kida!
                </p>
                <p className="text-xs text-muted-foreground">
                    You have 3 new tasks today.
                </p>
            </Glass>
        </BounceIn>
    )
}
