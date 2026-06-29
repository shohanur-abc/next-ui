import { PulseGlow } from "@/components/animations/surface/pulse-glow"
import { Input } from "@/components/ui/input"
import { RiSparklingLine, RiSearchLine } from "@remixicon/react"

export default function Example() {
    return (
        <label htmlFor="pulse-search" className="relative">
            <RiSearchLine className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <PulseGlow color="var(--primary)" asChild>
                <Input
                    id="pulse-search"
                    placeholder="Search the docs..."
                    className="border-0 bg-card! pr-11 pl-11"
                />
            </PulseGlow>
            <RiSparklingLine className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 animate-pulse text-primary" />
        </label>
    )
}
