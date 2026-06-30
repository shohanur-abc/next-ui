import { DottedGrid } from "@/components/animations/surface/dotted-grid"
import { Glass } from "@/components/animations/surface/glass"

/** animate-dotted-grid — a reusable dot-grid background overlay. */
export default function Example() {
    return (
        <Glass className="relative isolate w-full max-w-sm overflow-hidden rounded-xl border bg-card p-6">
            <DottedGrid />
            <h4 className="text-sm font-semibold">Dotted grid</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                A quiet design-tool texture for empty states and panels.
            </p>
        </Glass>
    )
}
