import { FadeIn } from "@/components/animations/entrance/fade-in"
import { Glass } from "@/components/animations/surface/glass"
import { RiCheckboxCircleFill } from "@remixicon/react"

/** animate-fade-in — a success toast fading in. */
export default function Example() {
    return (
        <FadeIn asChild>
            <Glass className="w-full max-w-sm flex items-center gap-3 p-4 shadow-sm" >
                <RiCheckboxCircleFill className="size-6 shrink-0 text-primary" />
                <div className="min-w-0">
                    <p className="text-sm font-semibold">Changes saved</p>
                    <p className="text-xs text-muted-foreground">
                        Your profile has been updated.
                    </p>
                </div>
            </Glass>
        </FadeIn>
    )
}
