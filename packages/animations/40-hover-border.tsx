import { HoverBorder } from "@/components/animations/interaction/hover-border"

/** animate-hover-border — fades in an animated conic-gradient border on hover. */
export default function Example() {
    return (
        <HoverBorder radius="0.875rem" padding={2} className="w-full max-w-sm rounded-xl">
            <div className="rounded-[inherit] p-6">
                <h4 className="text-sm font-semibold">Hover border</h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    A rotating accent frame appears only while the card is hovered.
                </p>
            </div>
        </HoverBorder>
    )
}
