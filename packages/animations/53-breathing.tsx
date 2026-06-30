import { Breathing } from "@/components/animations/motion/breathing"
import { Glass } from "@/components/animations/surface/glass"

/** animate-breathing — a slow opacity and scale pulse for calm ambient states. */
export default function Example() {
    return (
        <Breathing scale={1.1}>
            <Glass className="flex size-36 items-center justify-center rounded-full text-sm font-semibold">
                Breathing
            </Glass>
        </Breathing>
    )
}
