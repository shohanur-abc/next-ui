import { Cube } from "@/components/animations/loading/cube"
import { Glass } from "@/components/animations/surface/glass"

/** animate-cube — a 3D cube flipping on two axes for loading states. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <Cube color="var(--color-rose-500)" size={42} />
            <span className="text-xs font-medium text-muted-foreground">
                Building preview
            </span>
        </Glass>
    )
}
