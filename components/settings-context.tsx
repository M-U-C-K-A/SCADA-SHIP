"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface SettingsContextType {
	safetyEnabled: boolean
	setSafetyEnabled: (enabled: boolean) => void
	commandPaletteEnabled: boolean
	setCommandPaletteEnabled: (enabled: boolean) => void
	contextMenuEnabled: boolean
	setContextMenuEnabled: (enabled: boolean) => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
	const [safetyEnabled, setSafetyEnabled] = useState(true)
	const [commandPaletteEnabled, setCommandPaletteEnabled] = useState(true)
	const [contextMenuEnabled, setContextMenuEnabled] = useState(true)

	// Load from localStorage on mount
	useEffect(() => {
		const savedSafety = localStorage.getItem("scada-safety-enabled")
		if (savedSafety !== null) setSafetyEnabled(savedSafety === "true")

		const savedCmd = localStorage.getItem("scada-cmd-enabled")
		if (savedCmd !== null) setCommandPaletteEnabled(savedCmd === "true")

		const savedCtx = localStorage.getItem("scada-ctx-enabled")
		if (savedCtx !== null) setContextMenuEnabled(savedCtx === "true")
	}, [])

	// Save changes
	useEffect(() => {
		localStorage.setItem("scada-safety-enabled", String(safetyEnabled))
	}, [safetyEnabled])

	useEffect(() => {
		localStorage.setItem("scada-cmd-enabled", String(commandPaletteEnabled))
	}, [commandPaletteEnabled])

	useEffect(() => {
		localStorage.setItem("scada-ctx-enabled", String(contextMenuEnabled))
	}, [contextMenuEnabled])

	return (
		<SettingsContext.Provider
			value={{
				safetyEnabled,
				setSafetyEnabled,
				commandPaletteEnabled,
				setCommandPaletteEnabled,
				contextMenuEnabled,
				setContextMenuEnabled,
			}}
		>
			{children}
		</SettingsContext.Provider>
	)
}

export function useSettings() {
	const context = useContext(SettingsContext)
	if (context === undefined) {
		throw new Error("useSettings must be used within a SettingsProvider")
	}
	return context
}
