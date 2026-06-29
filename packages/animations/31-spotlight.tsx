import { Spotlight } from "@/components/animations/surface/spotlight"
import { Glass } from "@/components/animations/surface/glass"
import { RiBookletLine, RiRocketLine, RiShieldLine, } from "@remixicon/react"

const features = [
    {
        icon: RiRocketLine,
        title: "Blazing fast",
        body: "Hover anywhere to reveal a cursor-tracked glow.",
    },
    {
        icon: RiShieldLine,
        title: "Secure",
        body: "Spotlight surfaces accent content on demand.",
    },
    {
        icon: RiBookletLine,
        title: "Instant",
        body: "A radial highlight follows the pointer fluidly.",
    },
]

/** animate-spotlight — cards that glow under the cursor on hover. */
export default function Example() {
    return (
        <div className="grid w-full gap-4 @2xl:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
                <Spotlight
                    key={title}
                    asChild
                    size={180}
                    opacity={18}
                    radius="0.75rem"
                >
                    <Glass className="rounded-xl p-5 transition-shadow hover:shadow-md">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="size-5" />
                        </div>
                        <h4 className="mt-3 font-heading text-sm font-semibold">
                            {title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {body}
                        </p>
                    </Glass>
                </Spotlight>
            ))}
        </div>
    )
}
