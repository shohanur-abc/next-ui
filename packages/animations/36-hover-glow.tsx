import { HoverGlow } from "@/components/animations/interaction/hover-glow"
import { Glass } from "@/components/animations/surface/glass"
import { RiSparkling2Line } from "@remixicon/react"

/** animate-hover-glow — a soft box-shadow glow that appears on hover. */
export default function Example() {
    return (
        <HoverGlow intensity={28} className="rounded-xl">
            <Glass className="w-full max-w-sm rounded-xl p-6">
                <RiSparkling2Line className="size-6 text-primary" />
                <h4 className="mt-4 text-sm font-semibold">Hover glow</h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Move over the panel to reveal a reusable glow treatment.
                </p>
            </Glass>
        </HoverGlow>
    )
}
