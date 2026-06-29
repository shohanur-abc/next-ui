import { Marquee } from "@/components/animations/motion/marquee"
import { Glass } from "@/components/animations/surface/glass"

const logos = ["Acme", "Globex", "Umbrella", "Initech", "Hooli", "Pied Piper", "Vandelay", "Soylent"]

/** animate-marquee — an infinite logo cloud scrolling seamlessly. */
export default function Example() {
    return (
        <div className="flex w-full flex-col gap-4">
            <Marquee speed={22} gap="1.5rem" className="py-1">
                {logos.map((name) => (
                    <Glass
                        key={name}
                        className="flex items-center gap-2 rounded-lg px-4 py-2"
                        blur={6}
                        shadow={false}
                    >
                        <span className="size-2 rounded-full bg-primary" />
                        <span className="whitespace-nowrap font-heading text-sm font-semibold">
                            {name}
                        </span>
                    </Glass>
                ))}
            </Marquee>

            <Marquee speed={16} gap="1.5rem" direction="right" pauseOnHover className="opacity-60">
                {logos.slice().reverse().map((name) => (
                    <span
                        key={name}
                        className="whitespace-nowrap text-sm text-muted-foreground"
                    >
                        {name}
                    </span>
                ))}
            </Marquee>
        </div>
    )
}
