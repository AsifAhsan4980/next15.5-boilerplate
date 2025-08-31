// context/theme-context.tsx
"use client"

import * as React from "react"
import { useTheme } from "next-themes"

type ThemeContextType = {
    setCustomTheme: (theme: string) => void
    currentTheme: string
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
    const { setTheme, theme } = useTheme()
    const [currentTheme, setCurrentTheme] = React.useState(theme || "system")

    const setCustomTheme = (newTheme: string) => {
        setCurrentTheme(newTheme)

        // For light/dark themes, use next-themes
        if (newTheme === "light" || newTheme === "dark" || newTheme === "system") {
            setTheme(newTheme)
        } else {
            // For custom themes, manually update the class
            document.documentElement.className = newTheme
            // Also store in localStorage for persistence
            localStorage.setItem("theme", newTheme)
        }
    }

    React.useEffect(() => {
        // Initialize theme from localStorage if exists
        const savedTheme = localStorage.getItem("theme")
        if (savedTheme && savedTheme !== "light" && savedTheme !== "dark" && savedTheme !== "system") {
            document.documentElement.className = savedTheme
            setCurrentTheme(savedTheme)
        }
    }, [])

    return (
        <ThemeContext.Provider value={{ setCustomTheme, currentTheme: currentTheme || "system" }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useCustomTheme() {
    const context = React.useContext(ThemeContext)
    if (context === undefined) {
        throw new Error("useCustomTheme must be used within a CustomThemeProvider")
    }
    return context
}