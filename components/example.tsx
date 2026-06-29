import { cn } from "@/lib/utils"
import Image from "next/image"

function ExampleWrapper({ className, ...props }: React.ComponentProps<"ul">) {
    return (
        <div className="relative w-full bg-muted dark:bg-background">
            <ul
                data-slot="example-wrapper"
                className={cn(
                    "mx-auto grid w-full min-w-0 grid-flow-dense content-center items-start gap-8 p-4 pt-2 @sm:p-6 @md:gap-8 @lg:p-12 @3xl:gap-12",
                    className
                )}
                {...props}
            />
        </div>
    )
}

function Example({
    title,
    caption,
    children,
    className,
    containerClassName,
    ...props
}: React.ComponentProps<"li"> & {
    title?: string
    caption?: string
    containerClassName?: string
}) {
    return (
        <li
            data-slot="example"
            className={cn(
                "mx-auto flex w-full min-w-0 flex-col gap-1 self-stretch",
                containerClassName
            )}
            {...props}
        >
            {(title || caption) && (
                <div className="flex items-baseline justify-between gap-2 px-1.5 py-2">
                    {title && (
                        <span className="text-xs font-medium text-foreground">
                            {title}
                        </span>
                    )}
                    {caption && (
                        <span className="truncate font-mono text-[11px] text-muted-foreground">
                            {caption}
                        </span>
                    )}
                </div>
            )}
            <div
                data-slot="example-content"
                className={cn(
                    "relative isolate min-w-0 flex-1 rounded-xl bg-card p-12 text-foreground",
                    className
                )}
            >
                {children}
                <div className="absolute inset-0 -z-20 overflow-hidden">
                    <Image
                        src="/gleaming-starry.png"
                        alt="Example background"
                        fill
                        sizes="100vw"
                        className="hidden scale-110 object-cover dark:block"
                    />
                </div>
                <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/70 via-background/88 to-background/95 dark:from-background/70 dark:via-background/82 dark:to-background/95" />
            </div>
        </li>
    )
}

export { ExampleWrapper, Example }
