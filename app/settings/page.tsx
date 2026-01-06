"use client"

import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Bell, Shield, Server, Mail } from "lucide-react"
import { GearIcon } from "@radix-ui/react-icons"
import { useSettings } from "@/components/settings-context"

export default function SettingsPage() {
	const {
		safetyEnabled, setSafetyEnabled,
		commandPaletteEnabled, setCommandPaletteEnabled,
		contextMenuEnabled, setContextMenuEnabled
	} = useSettings()

	return (
		<div className="flex flex-col gap-4 p-4 max-w-4xl mx-auto w-full">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold">Settings</h1>
			</div>

			<Tabs defaultValue="ui" className="w-full">
				<TabsList className="grid w-full grid-cols-4">
					<TabsTrigger value="ui">
						<Shield className="mr-2 h-4 w-4" />
						Safety & UI
					</TabsTrigger>
					<TabsTrigger value="thresholds">
						<Server className="mr-2 h-4 w-4" />
						Thresholds
					</TabsTrigger>
					<TabsTrigger value="notifications">
						<Bell className="mr-2 h-4 w-4" />
						Notifications
					</TabsTrigger>
					<TabsTrigger value="general">
						<GearIcon className="mr-2 h-4 w-4" />
						General
					</TabsTrigger>
				</TabsList>

				<TabsContent value="ui" className="space-y-4 mt-4">
					<Card>
						<CardHeader>
							<CardTitle>Safety & Interface Control</CardTitle>
							<CardDescription>
								Manage operational safety and global UI features.
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="flex items-center justify-between space-x-2">
								<div className="space-y-0.5">
									<Label className="text-base">Safety Dialogs</Label>
									<p className="text-sm text-muted-foreground">
										Require confirmation for critical actions (Start/Stop).
									</p>
								</div>
								<Switch
									checked={safetyEnabled}
									onCheckedChange={setSafetyEnabled}
								/>
							</div>
							<div className="flex items-center justify-between space-x-2">
								<div className="space-y-0.5">
									<Label className="text-base">Command Palette</Label>
									<p className="text-sm text-muted-foreground">
										Enable global search command (⌘+K).
									</p>
								</div>
								<Switch
									checked={commandPaletteEnabled}
									onCheckedChange={setCommandPaletteEnabled}
								/>
							</div>
							<div className="flex items-center justify-between space-x-2">
								<div className="space-y-0.5">
									<Label className="text-base">Global Context Menu</Label>
									<p className="text-sm text-muted-foreground">
										Enable right-click menu system.
									</p>
								</div>
								<Switch
									checked={contextMenuEnabled}
									onCheckedChange={setContextMenuEnabled}
								/>
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="thresholds" className="space-y-4 mt-4">
					<Card>
						<CardHeader>
							<CardTitle>Resource Thresholds</CardTitle>
							<CardDescription>
								Configure the limits for CPU and Memory usage that trigger alerts.
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="space-y-4">
								<div className="flex items-center justify-between">
									<Label htmlFor="cpu-threshold">CPU Warning Threshold (%)</Label>
									<span className="text-sm text-muted-foreground">80%</span>
								</div>
								<Slider defaultValue={[80]} max={100} step={1} />
								<p className="text-[0.8rem] text-muted-foreground">
									Alert when container CPU usage exceeds this value.
								</p>
							</div>

							<div className="space-y-4">
								<div className="flex items-center justify-between">
									<Label htmlFor="ram-threshold">Memory Warning Threshold (%)</Label>
									<span className="text-sm text-muted-foreground">85%</span>
								</div>
								<Slider defaultValue={[85]} max={100} step={1} />
								<p className="text-[0.8rem] text-muted-foreground">
									Alert when container RAM usage exceeds this value.
								</p>
							</div>

							<div className="flex items-center space-x-2">
								<Switch id="auto-restart" />
								<Label htmlFor="auto-restart">Auto-Restart Critical Containers</Label>
							</div>
						</CardContent>
						<CardFooter>
							<Button>Save Changes</Button>
						</CardFooter>
					</Card>
				</TabsContent>

				<TabsContent value="notifications" className="space-y-4 mt-4">
					<Card>
						<CardHeader>
							<CardTitle>SMTP Configuration</CardTitle>
							<CardDescription>
								Configure email settings for sending system alerts.
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="grid gap-2">
								<Label htmlFor="email">Alert Recipient Email</Label>
								<div className="relative">
									<Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
									<Input id="email" type="email" placeholder="admin@example.com" className="pl-9" />
								</div>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="grid gap-2">
									<Label htmlFor="smtp-host">SMTP Host</Label>
									<Input id="smtp-host" placeholder="smtp.gmail.com" />
								</div>
								<div className="grid gap-2">
									<Label htmlFor="smtp-port">SMTP Port</Label>
									<Input id="smtp-port" placeholder="587" />
								</div>
							</div>
							<div className="grid gap-2">
								<Label htmlFor="smtp-user">SMTP Username</Label>
								<Input id="smtp-user" placeholder="user@example.com" />
							</div>
							<div className="grid gap-2">
								<Label htmlFor="smtp-pass">SMTP Password</Label>
								<Input id="smtp-pass" type="password" />
							</div>
						</CardContent>
						<CardFooter className="flex justify-between">
							<Button variant="outline">Test Connection</Button>
							<Button>Save Settings</Button>
						</CardFooter>
					</Card>
				</TabsContent>

				<TabsContent value="general" className="space-y-4 mt-4">
					<Card>
						<CardHeader>
							<CardTitle>System Preferences</CardTitle>
							<CardDescription>
								Manage general application settings.
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="flex items-center justify-between rounded-lg border p-4">
								<div className="space-y-0.5">
									<Label className="text-base">Refresh Rate</Label>
									<p className="text-sm text-muted-foreground">
										Telemetry update frequency (ms)
									</p>
								</div>
								<div className="w-[100px]">
									<Input type="number" defaultValue={1000} />
								</div>
							</div>
							<div className="flex items-center justify-between rounded-lg border p-4">
								<div className="space-y-0.5">
									<Label className="text-base">Data Retention</Label>
									<p className="text-sm text-muted-foreground">
										Days to keep historical data
									</p>
								</div>
								<div className="w-[100px]">
									<Input type="number" defaultValue={30} />
								</div>
							</div>
						</CardContent>
						<CardFooter>
							<Button>Save Preferences</Button>
						</CardFooter>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}
