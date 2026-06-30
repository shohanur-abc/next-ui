import { PulseScale } from "@/components/animations/motion/pulse-scale"
import { Glass } from "@/components/animations/surface/glass"

/** animate-pulse-scale — gently scales an element up and down forever. */
export default function Example() {
    return (
        <PulseScale scale={1.08}>
            <Glass className="rounded-xl px-6 py-4 text-sm font-semibold">
                Pulse scale
            </Glass>
        </PulseScale>
    )
}
