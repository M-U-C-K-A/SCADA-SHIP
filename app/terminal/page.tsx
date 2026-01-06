export default async function TerminalPage() {
	// Artificial delay to show skeleton
	await new Promise((resolve) => setTimeout(resolve, 2000));

	return (
		<div className="flex flex-col gap-4 p-4 h-[calc(100vh-4rem)]">
			<h1 className="text-2xl font-bold">Integrated Terminal</h1>
			<div className="flex-1 rounded-xl border bg-black p-4 font-mono text-sm text-green-500 shadow-inner">
				<p>$ connecting to local docker socket...</p>
				<p>$ connection established.</p>
				<p>$ _</p>
			</div>
		</div>
	)
}
