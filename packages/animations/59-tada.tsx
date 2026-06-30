import { Tada } from "@/components/animations/motion/tada"
import { Glass } from "@/components/animations/surface/glass"
import { RiGiftLine } from "@remixicon/react"

/** animate-tada — a celebratory pop and rotate attention animation. */
export default function Example() {
    return (
        <Tada duration={1.4}>
            <Glass className="flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-semibold">
                <RiGiftLine className="size-5 text-amber-500" />
                Reward unlocked
            </Glass>
        </Tada>
    )
}
