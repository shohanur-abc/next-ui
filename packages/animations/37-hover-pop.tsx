import { HoverPop } from "@/components/animations/interaction/hover-pop"
import { Button } from "@/components/ui/button"
import { RiArrowRightLine } from "@remixicon/react"

/** animate-hover-pop — a springy scale-up hover interaction for buttons. */
export default function Example() {
    return (
        <HoverPop asChild scale={1.08}>
            <Button size="lg" className="gap-2">
                Pop on hover
                <RiArrowRightLine className="size-4" />
            </Button>
        </HoverPop>
    )
}
