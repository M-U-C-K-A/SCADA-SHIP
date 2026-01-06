import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default async function AlertsPage() {
	// Artificial delay to show skeleton
	await new Promise((resolve) => setTimeout(resolve, 2000));

	return (
		<div className="flex flex-col gap-4 p-4">
			<h1 className="text-2xl font-bold">System Alerts</h1>

			<div className="space-y-4">
				<Alert variant="destructive">
					<AlertCircle className="h-4 w-4" />
					<AlertTitle>Critical Error</AlertTitle>
					<AlertDescription>
						Container "db-prod" high CPU usage (98%).
					</AlertDescription>
				</Alert>

				<Alert>
					<AlertCircle className="h-4 w-4" />
					<AlertTitle>Warning</AlertTitle>
					<AlertDescription>
						Disk space running low on volume "backup".
					</AlertDescription>
				</Alert>
			</div>
		</div>
	)
}
