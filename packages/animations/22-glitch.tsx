import { GlitchText } from "@/components/animations/typography/glitch-text"

/** glitch — RGB-split jitter for headings or error / status states. */
export default function Example() {
    return (
        <GlitchText className="font-heading text-2xl font-black tracking-[0.2em]">
            SYSTEM ONLINE
        </GlitchText>
    )
}
