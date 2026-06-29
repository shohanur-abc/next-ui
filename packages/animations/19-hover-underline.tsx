import { HoverUnderline } from "@/components/animations/interaction/hover-underline"

/** hover-underline — animated grow-from-left underline on nav links. */
export default function Example() {
    const items = ["Home", "Features", "Pricing", "Docs", "Blog"]
    return (
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {items.map((it, i) => (
                <HoverUnderline as="a" href="#" key={it} className={`text-sm font-medium text-muted-foreground transition-colors hover:text-foreground ${i === 0 ? "text-foreground" : ""}`}>
                    {it}
                </HoverUnderline>
            ))}
        </nav>
    )
}
