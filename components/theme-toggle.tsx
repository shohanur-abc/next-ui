"use client"

import { useTheme } from "next-themes"
import { RiSunLine, RiMoonLine } from "@remixicon/react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()

    return (
        <Button
            variant="outline"
            size="icon"
            aria-label="Toggle theme"
            onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="rounded-full"
        >
            {/* Icons swap via the .dark class on <html> — no JS state needed */}
            <RiSunLine className="hidden size-4 dark:block" />
            <RiMoonLine className="block size-4 dark:hidden" />
        </Button>
    )
}
