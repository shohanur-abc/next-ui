import { Spin } from "@/components/animations/motion/spin"
import { SpinnerRing } from "@/components/animations/loading/spinner-ring"
import { RiLoader4Line, RiRefreshLine } from "@remixicon/react"

/** animate-spin — continuously rotating loaders at different speeds. */
export default function Example() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-10">
            <div className="flex flex-col items-center gap-2">
                <Spin asChild duration={1}>
                    <RiLoader4Line className="size-10 text-primary" />
                </Spin>
                <span className="text-xs text-muted-foreground">1s</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <Spin asChild duration={2}>
                    <RiRefreshLine className="size-10 text-foreground" />
                </Spin>
                <span className="text-xs text-muted-foreground">2s</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <SpinnerRing size={40} thickness={4} />
                <span className="text-xs text-muted-foreground">ring</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <Spin duration={2} direction="reverse" className="flex size-12 items-center justify-center rounded-lg border border-dashed border-primary/40 text-primary">
                    <span className="text-xs font-mono">rev</span>
                </Spin>
                <span className="text-xs text-muted-foreground">reverse</span>
            </div>
        </div>
    )
}
