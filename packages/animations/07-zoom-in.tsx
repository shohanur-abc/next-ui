import { ZoomIn } from "@/components/animations/entrance/zoom-in"
import { RiCheckLine } from "@remixicon/react"
import { Badge } from "@/components/ui/badge"

/** animate-zoom-in — a success confirmation popping into view. */
export default function Example() {
    return (
        <ZoomIn className="flex w-full max-w-sm flex-col items-center gap-3">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <RiCheckLine className="size-8" />
            </div>
            <Badge variant="secondary" className="rounded-full">
                Order confirmed
            </Badge>
        </ZoomIn>
    )
}
