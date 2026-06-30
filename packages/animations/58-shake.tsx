import { Shake } from "@/components/animations/motion/shake"
import { Glass } from "@/components/animations/surface/glass"
import { RiErrorWarningLine } from "@remixicon/react"

/** animate-shake — horizontal jitter for error or rejected-action feedback. */
export default function Example() {
    return (
        <Shake distance={10}>
            <Glass className="flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-semibold">
                <RiErrorWarningLine className="size-5 text-rose-500" />
                Invalid password
            </Glass>
        </Shake>
    )
}
