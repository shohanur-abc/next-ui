import { Jelly } from "@/components/animations/motion/jelly"
import { Button } from "@/components/ui/button"

/** animate-jelly — a wobbly squish loop for playful UI accents. */
export default function Example() {
    return (
        <Jelly>
            <Button size="lg" variant="secondary">
                Jelly motion
            </Button>
        </Jelly>
    )
}
