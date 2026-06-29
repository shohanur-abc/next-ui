import { Float } from "@/components/animations/motion/float"
import { Glass } from "@/components/animations/surface/glass"

const stats = [
    { value: "2,500+", suffix: "+", label: "Properties", tone: "text-primary" },
    {
        value: "1,200+",
        suffix: "+",
        label: "Happy Clients",
        tone: "text-foreground",
    },
    {
        value: "15+",
        suffix: "+",
        label: "Years Experience",
        tone: "text-foreground",
    },
    { value: "100%", suffix: "%", label: "Satisfaction", tone: "text-primary" },
]

export default function Example() {
    return (
        <div className="grid gap-3 @2xl:grid-cols-4">
            {stats.map((stat, i) => (
                <Glass asChild key={stat.label} >
                    <Float delay={i * 0.4} translateY={10}>
                        <div className="rounded-lg p-4 shadow-sm">
                            <strong
                                className={`block font-heading text-2xl font-semibold ${stat.tone}`}
                            >
                                {stat.value}
                            </strong>
                            <span className="text-sm text-muted-foreground">
                                {stat.label}
                            </span>
                        </div>
                    </Float>
                </Glass>
            ))}
        </div>
    )
}
