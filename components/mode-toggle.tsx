"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
	const { theme, setTheme } = useTheme()

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark")
	}

	return (
		<Button variant="ghost" size="icon" onClick={toggleTheme} className="w-full justify-start md:justify-center">
			<div className="relative">
				<Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
				<Moon className="absolute top-0 h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
			</div>
			<span className="ml-2 md:hidden group-data-[collapsible=icon]:hidden">Toggle Theme</span>
			<span className="sr-only">Toggle theme</span>
		</Button>
	)
}
