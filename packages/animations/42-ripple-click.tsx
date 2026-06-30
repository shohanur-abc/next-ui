import { RippleClick } from "@/components/animations/interaction/ripple-click"
import { Button } from "@/components/ui/button"

/** animate-ripple-click — creates a click-origin ripple inside the target. */
export default function Example() {
    return (
        <RippleClick asChild opacity={30}>
            <Button size="lg" variant="outline">
                Click for ripple
            </Button>
        </RippleClick>
    )
}
