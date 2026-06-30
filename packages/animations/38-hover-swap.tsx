import { HoverSwap } from "@/components/animations/interaction/hover-swap"
import { Button } from "@/components/ui/button"
import { RiCheckLine } from "@remixicon/react"

/** animate-hover-swap — crossfades primary content into alternate hover content. */
export default function Example() {
    return (
        <HoverSwap swap={<RiCheckLine className="size-5 text-emerald-500" />}>
            <Button variant="outline" size="lg" className="min-w-44">
                Hover to confirm
            </Button>
        </HoverSwap>
    )
}
