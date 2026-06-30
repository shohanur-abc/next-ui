import { DotsWave } from "@/components/animations/loading/dots-wave"
import { Glass } from "@/components/animations/surface/glass"

/** animate-dots-wave — three dots bounce upward in a wave. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl p-8">
            <DotsWave height={12} />
            <span className="text-xs font-medium text-muted-foreground">
                Typing reply
            </span>
        </Glass>
    )
}
