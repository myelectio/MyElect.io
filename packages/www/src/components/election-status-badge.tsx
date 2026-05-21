import type { ElectionStatus } from "@myelect.io/client";
import {
	IconClock12,
	IconClockCheck,
	IconClockEdit,
	IconClockOff,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";

export default ({ status }: { status: ElectionStatus }) => {
	if (status === "ACTIVE")
		return (
			<Badge className="bg-green-100 text-green-700">
				<IconClockCheck />
				Active
			</Badge>
		);
	if (status === "PENDING")
		return (
			<Badge className="bg-blue-100 text-blue-700">
				<IconClock12 />
				Scheduled
			</Badge>
		);
	if (status === "DRAFT")
		return (
			<Badge className="bg-yellow-100 text-yellow-700">
				<IconClockEdit />
				Draft
			</Badge>
		);
	if (status === "ENDED")
		return (
			<Badge className="bg-gray-100 text-gray-700">
				<IconClockOff />
				Ended
			</Badge>
		);
	return status satisfies never;
};
