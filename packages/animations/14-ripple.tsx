import { Ripple } from "@/components/animations/surface/ripple"
import { RiChat3Line } from "@remixicon/react"

/** animate-ripple — expanding rings around a live chat indicator. */
export default function Example() {
    return (
        <Ripple color="oklch(0.7 0.15 162 / 60%)" className="bg-emerald-500 border border-emerald-600 text-white size-14">
            <RiChat3Line className="size-6" />
        </Ripple>
    )
}
