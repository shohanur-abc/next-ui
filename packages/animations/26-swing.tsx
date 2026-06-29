import { Swing } from "@/components/animations/motion/swing"
import { Badge } from "@/components/ui/badge"
import { RiMedalFill, RiCoupon3Fill } from "@remixicon/react"

/** animate-swing — pendulum sway for hanging badges and ornaments. */
export default function Example() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-10 py-2">
            <div className="flex flex-col items-center gap-1">
                <span className="h-3 w-px bg-muted-foreground/30" />
                <Swing asChild duration={2.5} angle={15}>
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500 shadow-sm">
                        <RiMedalFill className="size-8" />
                    </div>
                </Swing>
            </div>

            <div className="flex flex-col items-center gap-1">
                <span className="h-3 w-px bg-muted-foreground/30" />
                <Swing asChild duration={3.5} angle={10}>
                    <Badge className="bg-primary/10 text-primary">-30%</Badge>
                </Swing>
            </div>

            <div className="flex flex-col items-center gap-1">
                <span className="h-3 w-px bg-muted-foreground/30" />
                <Swing asChild duration={2} angle={20}>
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <RiCoupon3Fill className="size-6" />
                    </div>
                </Swing>
            </div>
        </div>
    )
}
