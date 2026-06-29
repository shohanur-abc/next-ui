import { Magnetic } from "@/components/animations/interaction/magnetic"
import { Button } from "@/components/ui/button"
import { Glass } from "@/components/animations/surface/glass"
import { RiArrowRightLine, RiHeart3Fill } from "@remixicon/react"

/** animate-magnetic — a CTA and icon that are pulled toward the cursor. */
export default function Example() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-10">
            <Magnetic asChild strength={0.4}>
                <Button className="gap-2 rounded-full">
                    Get started
                    <RiArrowRightLine className="size-4" />
                </Button>
            </Magnetic>

            <Magnetic asChild strength={0.6} spring={400}>
                <div className="flex size-16 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                    <RiHeart3Fill className="size-7" />
                </div>
            </Magnetic>

            <Magnetic strength={0.25} spring={200}>
                <Glass className="rounded-xl px-5 py-3 text-sm font-medium">
                    Hover me
                </Glass>
            </Magnetic>
        </div>
    )
}
