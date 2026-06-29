import { Aurora } from "@/components/animations/surface/aurora"
import { Glass } from "@/components/animations/surface/glass"
import { GradientText } from "@/components/animations/typography/gradient-text"
import { Button } from "@/components/ui/button"
import { RiArrowRightLine } from "@remixicon/react"

/** animate-aurora — a hero section with a drifting, blurred color backdrop. */
export default function Example() {
    return (
        <div className="relative w-full overflow-hidden rounded-2xl">
            <Aurora />
            <div className="relative z-10 flex flex-col items-center gap-4 rounded-xl px-8 py-12 text-center shadow-sm">
                <span className="text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
                    Now in public beta
                </span>
                <GradientText as="h3" duration={3} className="font-heading text-3xl font-bold">
                    Ship faster than light
                </GradientText>
                <p className="max-w-sm text-sm text-muted-foreground">
                    A living backdrop of drifting color sets the mood for any
                    hero. Pure CSS, zero JavaScript overhead.
                </p>
                <Button className="mt-1 gap-2 rounded-full">
                    Get started
                    <RiArrowRightLine className="size-4" />
                </Button>
            </div>
        </div>
    )
}
