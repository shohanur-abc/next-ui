import { HoverZoom } from "@/components/animations/interaction/hover-zoom"

/** animate-hover-zoom — scales media inside a clipped hover container. */
export default function Example() {
    return (
        <HoverZoom className="w-full max-w-sm rounded-xl border bg-card">
            <div className="flex aspect-video flex-col justify-end bg-linear-to-br from-cyan-500/20 via-primary/20 to-emerald-500/25 p-5">
                <h4 className="text-sm font-semibold">Zoom reveal</h4>
                <p className="text-xs text-muted-foreground">
                    Useful for thumbnails, covers, and previews.
                </p>
            </div>
        </HoverZoom>
    )
}
