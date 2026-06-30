import { NeonGlow } from "@/components/animations/surface/neon-glow"

/** animate-neon-glow — a pulsing neon outer-glow frame. */
export default function Example() {
    return (
        <NeonGlow className="w-full max-w-sm rounded-xl bg-card p-6">
            <h4 className="text-sm font-semibold">Neon glow</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                A pulsing frame for active, live, or selected states.
            </p>
        </NeonGlow>
    )
}
