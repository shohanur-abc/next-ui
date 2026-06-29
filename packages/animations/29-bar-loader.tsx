import { BarLoader } from "@/components/animations/loading/bar-loader"
import { Glass } from "@/components/animations/surface/glass"

/** animate-bar-loader — indeterminate and determinate traveling bars. */
export default function Example() {
    return (
        <Glass className="flex w-full max-w-sm flex-col gap-5 rounded-xl p-6">
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Uploading…</span>
                    <span className="text-muted-foreground">indeterminate</span>
                </div>
                <BarLoader width={240} height={6} duration={1.4} />
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Processing</span>
                    <span className="text-muted-foreground">determinate</span>
                </div>
                <BarLoader width={240} height={8} duration={1.8} mode="determinate" color="var(--color-violet-500)" />
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Queued</span>
                    <span className="text-muted-foreground">thin</span>
                </div>
                <BarLoader width={240} height={4} duration={1} color="var(--color-cyan-500)" trackColor="var(--color-cyan-500/15)" />
            </div>
        </Glass>
    )
}
