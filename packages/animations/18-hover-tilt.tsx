import { HoverTilt } from "@/components/animations/interaction/hover-tilt"
import { RiHeartFill } from "@remixicon/react"

/** hover-tilt — a product thumbnail that tilts in 3D on hover. */
export default function Example() {
    return (
        <HoverTilt className="relative w-full max-w-65 overflow-hidden rounded-xl border bg-linear-to-br from-primary/15 via-background to-emerald-500/15 p-5">
            <div className="flex items-start justify-between">
                <div className="size-12 rounded-xl bg-linear-to-br from-primary to-emerald-400" />
                <RiHeartFill className="size-5 text-rose-500" />
            </div>
            <h3 className="mt-4 font-heading font-semibold">
                Aurora Headphones
            </h3>
            <p className="text-xs text-muted-foreground">
                Hover to tilt in 3D.
            </p>
            <p className="mt-2 font-heading text-sm font-bold">$199</p>
        </HoverTilt>
    )
}
