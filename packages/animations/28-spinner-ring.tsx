import { SpinnerRing } from "@/components/animations/loading/spinner-ring"
import { Button } from "@/components/ui/button"
import { RiHeartFill } from "@remixicon/react"

/** animate-spinner-ring — a rotating arc loader in a loading button. */
export default function Example() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex flex-col items-center gap-2">
                <SpinnerRing size={48} thickness={5} />
                <span className="text-xs text-muted-foreground">sm</span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <SpinnerRing size={64} thickness={6} duration={1.2} color="var(--color-rose-500)" />
                <span className="text-xs text-muted-foreground">lg · rose</span>
            </div>

            <Button disabled className="gap-2">
                <SpinnerRing size={16} thickness={2} duration={0.7} color="var(--primary-foreground)" trackColor="color-mix(in oklch, var(--primary-foreground) 25%, transparent)" />
                Saving…
            </Button>

            <div className="flex flex-col items-center gap-2">
                <SpinnerRing asChild size={48} thickness={3} color="var(--color-rose-500)" trackColor="var(--color-rose-500/20)">
                    <RiHeartFill className="size-6 text-rose-500" />
                </SpinnerRing>
                <span className="text-xs text-muted-foreground">icon</span>
            </div>
        </div>
    )
}
