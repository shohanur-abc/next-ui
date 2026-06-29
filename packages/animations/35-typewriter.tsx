import { Typewriter } from "@/components/animations/typography/typewriter"
import { Glass } from "@/components/animations/surface/glass"

/** animate-typewriter — text typed out character-by-character with a caret. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-sm flex-col gap-3 rounded-xl p-6 font-mono shadow-sm">
            <div className="flex items-center gap-1.5">
                <span className="size-3 rounded-full bg-rose-400" />
                <span className="size-3 rounded-full bg-amber-400" />
                <span className="size-3 rounded-full bg-emerald-400" />
            </div>

            <p className="text-sm text-muted-foreground">
                <span className="text-primary">~</span>{" "}
                <Typewriter
                    text="We build delightful interfaces."
                    speed={55}
                    delay={300}
                    className="text-foreground"
                />
            </p>

            <p className="text-xs text-muted-foreground">
                <span className="text-primary">~</span>{" "}
                <Typewriter
                    text="looping taglines forever"
                    speed={70}
                    loop
                    deleteSpeed={35}
                    pause={1200}
                    className="text-foreground"
                />
            </p>
        </Glass>
    )
}
