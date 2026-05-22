import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export default () => (
	<div className="flex flex-col gap-y-8">
		{/* Heading */}
		<div className="flex items-center justify-between">
			<div>
				<h1 className="text-3xl font-semibold tracking-tight mb-2">Users</h1>
				<p className="text-sm text-muted-foreground">
					View all users in this system.
				</p>
			</div>
		</div>

		{/* Users */}
		<div className="overflow-hidden rounded-lg border">
			<Table>
				<TableHeader className="sticky top-0 z-10 bg-muted">
					<TableRow>
						<TableHead>No</TableHead>
						<TableHead>Name</TableHead>
						<TableHead>Email Address</TableHead>
						<TableHead>Club and Role</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody className="**:data-[slot=table-cell]:first:w-8">
					{Array.from({ length: 50 })
						.map((_, i) => i)
						.map((i) => (
							<TableRow key={i}>
								<TableCell className="font-medium">
									<Skeleton className="w-4 h-lh" />
								</TableCell>
								<TableCell className="font-medium">
									<span className="flex gap-x-2">
										<Skeleton className="w-12 h-lh" />
										<Skeleton className="w-24 h-lh" />
									</span>
								</TableCell>
								<TableCell>
									<Skeleton className="w-48 h-lh" />
								</TableCell>
								<TableCell>
									<span className="flex gap-x-2">
										<Skeleton className="w-12 h-lh" />
										<Skeleton className="w-16 h-lh" />
									</span>
								</TableCell>
							</TableRow>
						))}
				</TableBody>
			</Table>
		</div>
	</div>
);
