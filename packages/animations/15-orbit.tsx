import { Orbit } from "@/components/animations/motion/orbit"

/** animate-orbit — three dots revolving around a center point. */
export default function Example() {
    return (
        <div className="relative size-16">

            {['bg-primary', 'bg-amber-500', 'bg-sky-500'].map((color, index) => (
                <Orbit
                    key={index}
                    radius={30}
                    delay={-index}
                    duration={3}
                    size={12}
                    className={`rounded-full ${color}`}
                />
            ))}
            <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
        </div>
    )
}
