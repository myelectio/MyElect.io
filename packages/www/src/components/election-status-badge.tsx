import type { ElectionStatus } from "@myelect.io/client";
import {
	IconClock12,
	IconClockCheck,
	IconClockEdit,
	IconClockOff,
} from "@tabler/icons-react";
import type { ComponentProps } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default ({
	status,
	className,
	...props
}: ComponentProps<typeof Badge> & { status: ElectionStatus }) => {
	if (status === "ACTIVE")
		return (
			<Badge
				className={cn("bg-green-100 text-green-700", className)}
				{...props}
			>
				<IconClockCheck />
				Active
			</Badge>
		);
	if (status === "SCHEDULED")
		return (
			<Badge className={cn("bg-blue-100 text-blue-700", className)} {...props}>
				<IconClock12 />
				Scheduled
			</Badge>
		);
	if (status === "DRAFT")
		return (
			<Badge
				className={cn("bg-yellow-100 text-yellow-700", className)}
				{...props}
			>
				<IconClockEdit />
				Draft
			</Badge>
		);
	if (status === "ENDED")
		return (
			<Badge className={cn("bg-gray-100 text-gray-700", className)} {...props}>
				<IconClockOff />
				Ended
			</Badge>
		);
	return status satisfies never;
};
