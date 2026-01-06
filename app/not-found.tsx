import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
	return (
		<div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 text-center">
			<div className="flex items-center space-x-2 text-primary">
				<AlertTriangle className="w-12 h-12 text-destructive" />
				<span className="text-4xl font-bold tracking-tighter sm:text-5xl font-mono text-destructive">404</span>
			</div>
			<h2 className="text-xl font-semibold tracking-tight">Signal Lost</h2>
			<p className="text-muted-foreground max-w-sm">
				The requested resource is off the radar. Check vector coordinates.
			</p>
			<Button asChild variant="outline">
				<Link href="/">Return to Base</Link>
			</Button>
		</div>
	)
}
