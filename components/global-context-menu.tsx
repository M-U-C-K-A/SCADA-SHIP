"use client"

import {
	ContextMenu,
	ContextMenuCheckboxItem,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuRadioGroup,
	ContextMenuRadioItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuSub,
	ContextMenuSubContent,
	ContextMenuSubTrigger,
	ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { useSettings } from "@/components/settings-context"
import { useRouter } from "next/navigation"

export function GlobalContextMenu({ children }: { children: React.ReactNode }) {
	const { contextMenuEnabled } = useSettings()
	const router = useRouter()

	if (!contextMenuEnabled) {
		return <>{children}</>
	}

	return (
		<ContextMenu>
			<ContextMenuTrigger className="w-full h-full">
				{children}
			</ContextMenuTrigger>
			<ContextMenuContent className="w-64">
				<ContextMenuItem inset onClick={() => router.back()}>
					Back
					<ContextMenuShortcut>⌘[</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuItem inset disabled>
					Forward
					<ContextMenuShortcut>⌘]</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem inset onClick={() => window.location.reload()}>
					Reload Telemetry
					<ContextMenuShortcut>⌘R</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuLabel inset>System Control</ContextMenuLabel>
				<ContextMenuItem inset onClick={() => router.push("/settings")}>
					System Settings
				</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	)
}
