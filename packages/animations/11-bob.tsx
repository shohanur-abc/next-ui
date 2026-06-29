import { Bob } from "@/components/animations/motion/bob"
import { RiHeartFill } from "@remixicon/react"

/** animate-bob — a gently bobbing icon (idle state for avatars/emojis). */
export default function Example() {
    return (
        <div className="flex size-16 items-center justify-center rounded-2xl bg-rose-500/10">
            <Bob asChild>
                <RiHeartFill className="size-8 text-rose-500" />
            </Bob>
        </div>
    )
}
