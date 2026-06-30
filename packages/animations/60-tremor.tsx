import { Tremor } from "@/components/animations/motion/tremor"
import { Glass } from "@/components/animations/surface/glass"

/** animate-tremor — a subtle continuous micro-jitter for unstable/live states. */
export default function Example() {
    return (
        <Tremor distance={1.5}>
            <Glass className="rounded-xl px-5 py-4 text-sm font-semibold">
                Live sensor feed
            </Glass>
        </Tremor>
    )
}
