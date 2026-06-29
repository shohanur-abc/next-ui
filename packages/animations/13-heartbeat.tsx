import { Heartbeat } from "@/components/animations/motion/heartbeat"
import { Button } from "@/components/ui/button"
import { RiNotification3Line } from "@remixicon/react"

/** animate-heartbeat — a notification count badge pulsing like a heartbeat. */
export default function Example() {
    return (
        <div className="relative inline-flex">
            <Button variant="outline" size="icon-lg">
                <RiNotification3Line />
            </Button>
            <Heartbeat asChild>
                <span className="absolute -top-1 -right-1 inline-flex size-4 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white">
                    9
                </span>
            </Heartbeat>
        </div>
    )
}
