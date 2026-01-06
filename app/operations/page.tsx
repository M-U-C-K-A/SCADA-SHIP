export default async function OperationsPage() {
	// Artificial delay to show skeleton
	await new Promise((resolve) => setTimeout(resolve, 2000));

	return (
		<div className="flex flex-col gap-4 p-4">
			<h1 className="text-2xl font-bold">Operations Center</h1>
			<div className="rounded-xl border bg-card text-card-foreground shadow">
				<div className="p-6 pt-0">
					<div className="h-[400px] flex items-center justify-center border-dashed border-2 rounded-md mt-6">
						<span className="text-muted-foreground">Network Graph Visualization Placeholder</span>
					</div>
				</div>
			</div>
		</div>
	)
}
