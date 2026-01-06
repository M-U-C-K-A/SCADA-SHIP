import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
	return (
		<div className="flex flex-col gap-4 p-4 w-full h-full">
			<div className="flex items-center justify-between">
				<Skeleton className="h-8 w-[200px]" />
			</div>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Skeleton className="h-[125px] w-full rounded-xl" />
				<Skeleton className="h-[125px] w-full rounded-xl" />
				<Skeleton className="h-[125px] w-full rounded-xl" />
				<Skeleton className="h-[125px] w-full rounded-xl" />
			</div>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
				<Skeleton className="col-span-4 h-[400px] w-full rounded-xl" />
				<Skeleton className="col-span-3 h-[400px] w-full rounded-xl" />
			</div>
		</div>
	)
}
