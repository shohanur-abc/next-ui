import { Beam } from "@/components/animations/surface/beam"
import { Glass } from "@/components/animations/surface/glass"

/** animate-beam — a diagonal light beam sweeps across a surface. */
export default function Example() {
    return (
        <Glass asChild>
            <Beam className="w-full max-w-sm rounded-xl border bg-card p-6">
                <h4 className="text-sm font-semibold">Beam surface</h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    A travelling highlight passes across the panel.
                </p>
            </Beam>
        </Glass>
    )
}
