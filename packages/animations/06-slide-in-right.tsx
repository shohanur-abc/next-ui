import { SlideIn } from "@/components/animations/entrance/slide-in"

/** animate-slide-in-right — a chat message bubble arriving from the right. */
export default function Example() {
    return (
        <SlideIn
            direction="right"
            className="flex w-full max-w-sm items-end justify-end gap-2"
        >
            <div className="rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground">
                Hey! That animation looks great 🎉
            </div>
            <div className="size-7 shrink-0 rounded-full bg-linear-to-br from-primary to-emerald-400" />
        </SlideIn>
    )
}
