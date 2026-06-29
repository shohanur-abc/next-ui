import { HoverLift } from "@/components/animations/interaction/hover-lift"
import { Glass } from "@/components/animations/surface/glass"
import { RiStarFill } from "@remixicon/react"

/** hover-lift — a testimonial card that rises with a shadow on hover. */
export default function Example() {
    return (
        <HoverLift asChild className="w-full max-w-75 rounded-xl">
            <Glass className="rounded-xl p-5">
                <div className="flex items-center gap-2 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <RiStarFill key={i} className="size-4" />
                    ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed">
                    “Hover me — I lift with a soft shadow. Pure CSS, zero
                    JavaScript.”
                </p>
                <div className="mt-4 flex items-center gap-3">
                    <div className="size-8 rounded-full bg-linear-to-br from-primary to-emerald-400" />
                    <div className="text-xs">
                        <p className="font-medium">Ada Lovelace</p>
                        <p className="text-muted-foreground">Engineer</p>
                    </div>
                </div>
            </Glass>
        </HoverLift>
    )
}
