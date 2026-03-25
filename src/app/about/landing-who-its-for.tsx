import {
	IconBuildingCommunity,
	IconSchool,
	IconSoccerField,
	IconUsersGroup,
} from "@tabler/icons-react";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { APP_NAME } from "@/lib/config";

const audiences = [
	{
		icon: IconSchool,
		title: "Faculty clubs",
		description:
			"Elect course reps, faculty presidents, and academic committee members with a verifiable, auditable ballot.",
	},
	{
		icon: IconSoccerField,
		title: "Sports clubs",
		description:
			"Run AGM elections for club captains and committee roles quickly, so you can spend more time on the field.",
	},
	{
		icon: IconUsersGroup,
		title: "Cultural societies",
		description:
			"Engage your full membership with an accessible digital ballot, no printing, no counting by hand.",
	},
	{
		icon: IconBuildingCommunity,
		title: "Student committees",
		description:
			"Manage leadership elections for MSA-affiliated and department-level committees with full transparency.",
	},
];

export function LandingWhoItsFor() {
	return (
		<section id="who-its-for" className="bg-muted/40 px-6 py-16">
			<div className="mx-auto max-w-6xl">
				<div className="mb-10 text-center">
					<h2 className="text-3xl font-bold tracking-tight">
						Built for every Monash club
					</h2>
					<p className="mt-2 text-muted-foreground">
						Whether you have 10 members or 500, {APP_NAME} scales to your
						organisation.
					</p>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{audiences.map(({ icon: Icon, title, description }) => (
						<Card key={title}>
							<CardHeader>
								<Icon className="size-6 text-primary" />
								<CardTitle className="text-base font-semibold">
									{title}
								</CardTitle>
								<CardDescription>{description}</CardDescription>
							</CardHeader>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
