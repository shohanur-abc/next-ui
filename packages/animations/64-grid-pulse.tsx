import { GridPulse } from "@/components/animations/surface/grid-pulse"

/** animate-grid-pulse — a dot grid pulses outward from its center. */
export default function Example() {
    return (
        <div className="relative flex min-h-56 w-full max-w-sm items-center justify-center overflow-hidden rounded-xl border bg-card">
            <GridPulse size={220} cellSize={18} dotSize={2.5} />
        </div>
    )
}
