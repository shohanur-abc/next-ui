import { HoverShine } from "@/components/animations/interaction/hover-shine"
import { Glass } from "@/components/animations/surface/glass"
import { Button } from "@/components/ui/button"
import { RiCheckLine } from "@remixicon/react"

/** hover-shine — a diagonal light sweep crossing a pricing card on hover. */
export default function Example() {
    return (
        <HoverShine asChild className="w-full max-w-70 rounded-xl">
            <Glass className="rounded-xl p-5">
                <p className="font-heading text-lg font-bold">
                    $9
                    <span className="text-sm font-normal text-muted-foreground">
                        /mo
                    </span>
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                    {["10 projects", "Unlimited users", "Priority support"].map(
                        (f) => (
                            <li key={f} className="flex items-center gap-2">
                                <RiCheckLine className="size-4 text-primary" />
                                {f}
                            </li>
                        )
                    )}
                </ul>
                <Button size="sm" className="mt-4 w-full rounded-full">
                    Choose plan
                </Button>
            </Glass>
        </HoverShine>
    )
}
