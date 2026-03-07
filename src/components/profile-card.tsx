import {
	IconCalendar,
	IconCircle,
	IconMail,
	IconPencil,
	IconPhone,
	IconSchool,
	IconUser,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function ProfileCard() {
	return (
		<div>
			{" "}
			<div className="grid grid-cols-3 px-6 gap-4">
				<Card className="@container/card">
					<CardHeader>
						<CardTitle className="text-lg font-semibold">
							{" "}
							<IconUser className="size-4 inline mr-2" /> Profile Picture
						</CardTitle>
						<CardDescription></CardDescription>
					</CardHeader>
				</Card>
				<Card className="@container/card">
					<CardHeader>
						<CardTitle className="text font-semibold py-2">
							Student Details
						</CardTitle>
						<CardDescription>
							<div className="flex gap-2">
								<IconUser className="size-4" /> Student ID: 12345678
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconCalendar className="size-4" /> Date of Birth: 1 Jan 2000
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconCircle className="size-4" /> Gender : Female
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconPhone className="size-4" /> Phone Number : +61 1234 5678
							</div>
						</CardDescription>
					</CardHeader>
				</Card>
				<Card className="@container/card">
					<CardHeader>
						<CardTitle className="text font-semibold py-2">
							Study Details
						</CardTitle>
						<CardDescription>
							<div className="flex gap-2">
								<IconSchool className="size-4" /> Faculty : Information
								Technology
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconUser className="size-4" /> Year: 1st Sem - 2nd Year
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconPencil className="size-4" /> Course: Computer Science
							</div>
						</CardDescription>
						<CardDescription>
							<div className="flex gap-2">
								<IconMail className="size-4" /> Email :
								namasaya@student.monash.edu
							</div>
						</CardDescription>
					</CardHeader>
				</Card>
			</div>
			{/* <CardHeader>
						<CardDescription>University</CardDescription>
						<CardAction>
							<Badge variant="outline">
								<IconClockCheck />
								Ongoing
							</Badge>
						</CardAction>
					</CardHeader>

					<CardHeader>
						<CardTitle className="text-xl font-semibold tabular-nums @[250px]/card:text-2xl">
							Student Council Election 2026
						</CardTitle>
					</CardHeader>

					<CardFooter className="flex-col items-start gap-1.5 text-sm">
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconCalendar className="size-4" /> 10 March 2026 - 15 May 2026
						</div>
						<div className="line-clamp-1 flex gap-2 font-medium">
							<IconClock12 className="size-4" /> Voting ends in 3 days
						</div>
					</CardFooter> */}
		</div>
	);
}
