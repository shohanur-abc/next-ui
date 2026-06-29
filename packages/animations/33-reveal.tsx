import { Reveal } from "@/components/animations/entrance/reveal"
import { FadeIn } from "@/components/animations/entrance/fade-in"
import { Glass } from "@/components/animations/surface/glass"

/** animate-reveal — a section heading and image wiped into view with clip-path. */
export default function Example() {
    return (
        <div className="flex w-full max-w-md flex-col gap-4">
            <Reveal direction="up" className="overflow-hidden">
                <h3 className="font-heading text-2xl font-bold tracking-tight">
                    Reveal on scroll
                </h3>
            </Reveal>

            <FadeIn delay={0.1}>
                <p className="text-sm text-muted-foreground">
                    Content unmasks from a chosen direction as it enters the
                    viewport — cinematic, yet pure CSS.
                </p>
            </FadeIn>

            <div className="grid grid-cols-2 gap-3 pt-1">
                <Reveal direction="left" delay={0.15} className="overflow-hidden rounded-xl">
                    <Glass className="h-24 rounded-xl bg-linear-to-br from-primary/20 to-transparent" />
                </Reveal>
                <Reveal direction="right" delay={0.3} className="overflow-hidden rounded-xl">
                    <Glass className="h-24 rounded-xl bg-linear-to-br from-violet-500/20 to-transparent" />
                </Reveal>
            </div>
        </div>
    )
}
