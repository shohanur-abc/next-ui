import { Drift } from "@/components/animations/motion/drift"
import { Glass } from "@/components/animations/surface/glass"

/** animate-drift — a slow translate and rotate loop for floating UI elements. */
export default function Example() {
    return (
        <div className="flex min-h-48 items-center justify-center">
            <Drift distance={24} rotate={10}>
                <Glass className="rounded-xl px-6 py-4 text-sm font-semibold">
                    Drifting card
                </Glass>
            </Drift>
        </div>
    )
}
