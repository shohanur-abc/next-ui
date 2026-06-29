import { FlipIn as FlipInEffect } from "@/components/animations/entrance/flip-in"
import { Glass } from "@/components/animations/surface/glass"

/** animate-flip-in — a pricing card flipping in on the X axis (3D). */
export default function Example() {
    return (
        <FlipInEffect asChild className="w-full max-w-60 rounded-xl p-5">
            <Glass>
                <div className="size-10 rounded-lg bg-linear-to-br from-primary to-emerald-400" />
                <h3 className="mt-3 font-heading font-semibold">Pro plan</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                    Unlimited projects
                </p>
                <p className="mt-3 font-heading text-lg font-bold">
                    $9
                    <span className="text-sm font-normal text-muted-foreground">
                        /mo
                    </span>
                </p>
            </Glass>
        </FlipInEffect>
    )
}
