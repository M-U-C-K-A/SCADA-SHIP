"use client"

import * as React from "react"
import {
	CalendarIcon,
	EnvelopeClosedIcon,
	FaceIcon,
	GearIcon,
	PersonIcon,
	RocketIcon,
} from "@radix-ui/react-icons" // Fallback icons if lucide not imported individually

import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut,
} from "@/components/ui/command"
import { useSettings } from "@/components/settings-context"
import { useRouter } from "next/navigation"
import { Terminal, LayoutDashboard, Network, Bell } from "lucide-react"

export function GlobalCommand() {
	const [open, setOpen] = React.useState(false)
	const { commandPaletteEnabled } = useSettings()
	const router = useRouter()

	React.useEffect(() => {
		const down = (e: KeyboardEvent) => {
			if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
				e.preventDefault()
				setOpen((open) => !open)
			}
		}

		document.addEventListener("keydown", down)
		return () => document.removeEventListener("keydown", down)
	}, [])

	if (!commandPaletteEnabled) return null

	const runCommand = (command: () => void) => {
		setOpen(false)
		command()
	}

	return (
		<CommandDialog open={open} onOpenChange={setOpen}>
			<CommandInput placeholder="Type a command or search..." />
			<CommandList>
				<CommandEmpty>No results found.</CommandEmpty>
				<CommandGroup heading="Navigation">
					<CommandItem onSelect={() => runCommand(() => router.push("/"))}>
						<LayoutDashboard className="mr-2 h-4 w-4" />
						<span>Dashboard</span>
					</CommandItem>
					<CommandItem onSelect={() => runCommand(() => router.push("/operations"))}>
						<Network className="mr-2 h-4 w-4" />
						<span>Operations</span>
					</CommandItem>
					<CommandItem onSelect={() => runCommand(() => router.push("/terminal"))}>
						<Terminal className="mr-2 h-4 w-4" />
						<span>Terminal</span>
					</CommandItem>
					<CommandItem onSelect={() => runCommand(() => router.push("/settings"))}>
						<GearIcon className="mr-2 h-4 w-4" />
						<span>Settings</span>
					</CommandItem>
				</CommandGroup>
				<CommandSeparator />
				<CommandGroup heading="Actions">
					<CommandItem onSelect={() => runCommand(() => console.log("Restarting..."))}>
						<RocketIcon className="mr-2 h-4 w-4" />
						<span>Quick Restart System</span>
						<CommandShortcut>⌘R</CommandShortcut>
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</CommandDialog>
	)
}
