import { Gradient } from "@/components/animations/surface/gradient"
import { Button } from "@/components/ui/button"
import { RiArrowRightLine } from "@remixicon/react"

/** animate-gradient — an animated multi-stop gradient on a CTA button. */
export default function Example() {
    return (
        <Gradient asChild className="gap-2 rounded-full border-0 text-white shadow-lg">
            <Button>
                Upgrade plan
                <RiArrowRightLine className="size-4" />
            </Button>
        </Gradient>
    )
}
