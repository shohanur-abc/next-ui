import { OrbitRing } from "@/components/animations/motion/orbit-ring"
import { Glass } from "@/components/animations/surface/glass"

/** animate-orbit-ring — dots arranged on a ring rotate together. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <OrbitRing size={68} count={12} dotSize={6} duration={1.8} />
            <span className="text-xs font-medium text-muted-foreground">
                Orbiting workers
            </span>
        </Glass>
    )
}
