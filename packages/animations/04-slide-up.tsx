import { SlideIn } from "@/components/animations/entrance/slide-in";

/** animate-slide-up — a headline + subtext rising into view. */
export default function Example() {
    return (
        <SlideIn direction="up" className="flex w-full max-w-sm flex-col items-center gap-2 text-center">
            <span className="text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
                Announcing
            </span>
            <h3 className="font-heading text-2xl font-bold tracking-tight">
                Design without limits
            </h3>
            <p className="text-sm text-muted-foreground">
                New tools for modern teams, shipping today.
            </p>
        </SlideIn>
    )
}
