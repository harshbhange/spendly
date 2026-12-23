
import { motion } from "motion/react"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "../theme-provider"

export default function ThemeButton() {
    const { setTheme, theme } = useTheme()
    const isDark = theme === "dark"

    return (
        <div className="flex w-full items-center justify-between px-2 py-1">
            <span className="text-sm font-medium">Appearance</span>

            <button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className={`relative h-7 w-12 rounded-full p-1 ${isDark ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
            >
                <motion.span
                    className="absolute top-1 flex size-5 items-center justify-center rounded-full bg-background shadow-md"
                    animate={{ left: isDark ? "24px" : "4px" }}
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                    }}
                >
                    <motion.span
                        className="absolute"
                        animate={{
                            opacity: isDark ? 0 : 1,
                            rotate: isDark ? 90 : 0,
                            scale: isDark ? 0.5 : 1,
                        }}
                        transition={{ duration: 0.25 }}
                    >
                        <Sun size={13} />
                    </motion.span>

                    <motion.span
                        className="absolute"
                        animate={{
                            opacity: isDark ? 1 : 0,
                            rotate: isDark ? 0 : -90,
                            scale: isDark ? 1 : 0.5,
                        }}
                        transition={{ duration: 0.25 }}
                    >
                        <Moon size={13} />
                    </motion.span>
                </motion.span>
            </button>
        </div>
    )
}
