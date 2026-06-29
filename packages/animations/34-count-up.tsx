import { CountUp } from "@/components/animations/typography/count-up"
import { Glass } from "@/components/animations/surface/glass"

const stats = [
    { end: 12800, suffix: "+", label: "Users", decimals: 0 },
    { end: 99.9, suffix: "%", label: "Uptime", decimals: 1 },
    { end: 4.8, suffix: "/5", label: "Rating", decimals: 1 },
    { end: 2.5, suffix: "M", label: "Requests / day", decimals: 1, prefix: "$" },
]

/** animate-count-up — animated metrics that count up when scrolled into view. */
export default function Example() {
    return (
        <div className="grid gap-3 @2xl:grid-cols-4">
            {stats.map((stat) => (
                <Glass key={stat.label} className="rounded-lg p-4 shadow-sm">
                    <CountUp
                        as="strong"
                        end={stat.end}
                        decimals={stat.decimals}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        duration={2}
                        className="block font-heading text-2xl font-semibold text-primary"
                    />
                    <span className="text-sm text-muted-foreground">
                        {stat.label}
                    </span>
                </Glass>
            ))}
        </div>
    )
}
