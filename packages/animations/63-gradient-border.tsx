import { GradientBorder } from "@/components/animations/surface/gradient-border"

/** animate-gradient-border — a rotating conic-gradient frame around content. */
export default function Example() {
    return (
        <GradientBorder className="w-full max-w-sm rounded-xl">
            <div className="rounded-[inherit] p-6">
                <h4 className="text-sm font-semibold">Gradient border</h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    A reusable animated frame for featured cards.
                </p>
            </div>
        </GradientBorder>
    )
}
