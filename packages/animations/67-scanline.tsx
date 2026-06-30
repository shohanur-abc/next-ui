import { Glass } from "@/components/animations/surface/glass"
import { Scanline } from "@/components/animations/surface/scanline"

/** animate-scanline — a retro horizontal scanline overlay for panels. */
export default function Example() {
    return (
        <Glass className="relative isolate w-full max-w-sm overflow-hidden rounded-xl border bg-card p-6">
            <Scanline opacity={5} gap={3} />
            <h4 className="text-sm font-semibold">Scanline overlay</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Horizontal lines add a crisp monitor-like surface treatment.
            </p>
        </Glass>
    )
}
