import { Shimmer } from "@/components/animations/surface/shimmer-surface"

/**
 * Skeleton shimmer — content placeholders with a travelling sheen,
 * the standard "loading state" pattern for feeds and dashboards.
 */
export default function Example() {
    return (
        <div className="grid w-full gap-4 @lg:grid-cols-2">
            {/* Feed card skeleton */}
            <div className="rounded-xl border bg-background/40 p-4">
                <div className="flex items-center gap-3">
                    <Shimmer className="size-11 rounded-full" />
                    <div className="flex-1 space-y-2">
                        <Shimmer className="h-3 w-1/2 rounded" />
                        <Shimmer className="h-2.5 w-1/3 rounded" />
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <Shimmer className="h-3 w-full rounded" />
                    <Shimmer className="h-3 w-5/6 rounded" />
                    <Shimmer className="h-3 w-2/3 rounded" />
                </div>
                <Shimmer className="mt-4 h-32 w-full rounded-lg" />
            </div>

            {/* List skeleton */}
            <div className="rounded-xl border bg-background/40 p-4">
                <Shimmer className="mb-4 h-4 w-1/3 rounded" />
                <ul className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <li key={i} className="flex items-center gap-3">
                            <Shimmer className="size-8 rounded-md" />
                            <div className="flex-1 space-y-1.5">
                                <Shimmer className="h-2.5 w-3/4 rounded" />
                                <Shimmer className="h-2 w-1/2 rounded" />
                            </div>
                            <Shimmer className="h-6 w-12 rounded" />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
