import { Press } from "@/components/animations/interaction/press"
import { Button } from "@/components/ui/button"

/** animate-press — compresses a control while it is actively pressed. */
export default function Example() {
    return (
        <Press asChild scale={0.94}>
            <Button size="lg" variant="secondary">
                Press and hold
            </Button>
        </Press>
    )
}
