import { Glass } from "@/components/animations/surface/glass"
import { Mesh } from "@/components/animations/surface/mesh"

/** animate-mesh — an animated cross-hatched gradient mesh overlay. */
export default function Example() {
    return (
        <Glass className="relative isolate w-full max-w-sm overflow-hidden rounded-xl border bg-card p-6">
            <Mesh opacity={18} />
            <h4 className="text-sm font-semibold">Mesh overlay</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Layered grid lines drift behind the content.
            </p>
        </Glass>
    )
}
