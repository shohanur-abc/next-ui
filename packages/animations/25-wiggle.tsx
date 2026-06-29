import { Wiggle } from "@/components/animations/motion/wiggle"
import { Glass } from "@/components/animations/surface/glass"
import { RiNotification3Fill, RiAlarmWarningFill } from "@remixicon/react"

/** animate-wiggle — attention-grabbing oscillation for alerts and bells. */
export default function Example() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-8">
            <Wiggle asChild duration={1} angle={12}>
                <div className="flex size-14 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                    <RiNotification3Fill className="size-7" />
                </div>
            </Wiggle>

            <Wiggle asChild duration={0.6} angle={6}>
                <div className="flex size-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                    <RiAlarmWarningFill className="size-7" />
                </div>
            </Wiggle>

            <Glass className="flex items-center gap-2 rounded-full px-4 py-2">
                <Wiggle asChild duration={1.2}>
                    <span className="text-base">🔔</span>
                </Wiggle>
                <span className="text-sm font-medium">New mention</span>
            </Glass>
        </div>
    )
}
