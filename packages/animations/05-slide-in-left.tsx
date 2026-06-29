import { SlideIn } from "@/components/animations/entrance/slide-in"
import {
    RiHome2Line,
    RiDashboardLine,
    RiSettings3Line,
    RiUserLine,
} from "@remixicon/react"

const items = [
    { icon: RiHome2Line, label: "Home" },
    { icon: RiDashboardLine, label: "Dashboard" },
    { icon: RiSettings3Line, label: "Settings" },
    { icon: RiUserLine, label: "Profile" },
]

/** animate-slide-in-left — a sidebar menu sliding in from the left, staggered. */
export default function Example() {
    return (
        <nav className="flex w-full max-w-55 flex-col gap-1">
            {items.map((it, i) => (
                <SlideIn asChild key={it.label} delay={i * 0.12}>
                    <a
                        href="#"
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <it.icon className="size-4" />
                        {it.label}
                    </a>
                </SlideIn>
            ))}
        </nav>
    )
}
