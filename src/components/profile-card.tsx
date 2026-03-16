import {
	IconCalendar,
	IconCircle,
	IconMail,
	IconPencil,
	IconPhone,
	IconSchool,
	IconUser,
} from "@tabler/icons-react";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ProfileSmallCard } from "./profile-small-card";

const studentDetail = [
	{
		items: [
			{ label: "Student ID", value: "12345678" },
			{ label: "Date of Birth", value: "1 Jan 2000" },
			{ label: "Gender", value: "Female" },
		],
	},
	{
		items: [
			{ label: "Faculty", value: "Information Technology" },
			{ label: "Year", value: "1st Sem - 2nd Year" },
			{ label: "Course", value: "Computer Science" },
			{
				label: "Email",
				value: "namasaya@student.monash.edu",
			},
			{ label: "Phone Number", value: "+61 1234 5678" },
		],
	},
];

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
				<ProfileSmallCard data={studentDetail} />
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
