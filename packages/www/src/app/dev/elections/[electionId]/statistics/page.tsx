import Link from "next/link";
import { notFound } from "next/navigation";
import { ElectionStatisticsView } from "@/components/election-statistics-view";
import { StatisticsAccessDenied } from "@/components/statistics-access-denied";
import { StatisticsVisibilityControl } from "@/components/statistics-visibility-control";
import { Button } from "@/components/ui/button";
import { getElectionStatistics } from "@/data/election-statistics";
import { elections, hasElectionEnded } from "@/data/elections";
import {
	canManageElectionStatistics,
	canViewElectionStatistics,
	ROLES,
	type UserRole,
} from "@/lib/roles";
import { getSearchParam } from "@/lib/utils";

type DevStatisticsRole = "admin" | "voter" | "super_admin";

function getDevStatisticsRole(value: string | undefined): DevStatisticsRole {
	if (value === "voter" || value === "super_admin") {
		return value;
	}

	return "admin";
}

function getDevUserRoles(role: DevStatisticsRole, clubId: string): UserRole[] {
	if (role === "admin") {
		return [{ role: ROLES.CLUB_ADMIN, club_id: clubId }];
	}

	if (role === "super_admin") {
		return [{ role: ROLES.SUPER_ADMIN, club_id: null }];
	}

	return [{ role: ROLES.VOTER, club_id: clubId }];
}

function DevRoleSwitcher({
	electionId,
	role,
}: {
	electionId: string;
	role: DevStatisticsRole;
}) {
	const roles = [
		{ label: "Admin", value: "admin" },
		{ label: "Voter", value: "voter" },
		{ label: "Super admin", value: "super_admin" },
	] as const;

	return (
		<div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3">
			<p className="text-sm text-muted-foreground">
				Previewing statistics access as{" "}
				<span className="font-medium text-foreground">{role}</span>.
			</p>
			<div className="flex flex-wrap gap-2">
				{roles.map((item) => (
					<Button
						key={item.value}
						variant={role === item.value ? "default" : "outline"}
						nativeButton={false}
						render={
							<Link
								href={`/dev/elections/${electionId}/statistics?role=${item.value}`}
							/>
						}
					>
						{item.label}
					</Button>
				))}
			</div>
		</div>
	);
}

export default async function DevElectionStatisticsPage({
	params,
	searchParams,
}: PageProps<"/dev/elections/[electionId]/statistics">) {
	if (process.env.NODE_ENV === "production") {
		notFound();
	}

	const { electionId } = await params;
	const role = getDevStatisticsRole(getSearchParam(await searchParams, "role"));
	const election = elections.find((item) => item.id === electionId);

	if (!election) {
		throw new Error("Election not found.");
	}

	const result = await getElectionStatistics(electionId);
	const userRoles = getDevUserRoles(role, election.clubId);
	const canManageStatistics = canManageElectionStatistics(
		userRoles,
		election.clubId,
	);
	const statisticsVisibility = result?.statisticsVisibility ?? "hidden";
	const canViewStatistics =
		canManageStatistics ||
		canViewElectionStatistics({
			clubId: election.clubId,
			statisticsVisibility,
			userRoles,
		});

	return (
		<main className="min-h-screen bg-background p-6">
			<div className="mx-auto max-w-7xl">
				<DevRoleSwitcher electionId={electionId} role={role} />
				{canViewStatistics ? (
					<ElectionStatisticsView
						backHref="/about"
						backLabel="Exit preview"
						electionId={electionId}
						headerAction={
							<StatisticsVisibilityControl
								canPublish={canManageStatistics}
								electionId={electionId}
								isElectionEnded={hasElectionEnded(election)}
								isVisibleToVoters={statisticsVisibility === "visible_to_voters"}
							/>
						}
					/>
				) : (
					<StatisticsAccessDenied backHref="/about" backLabel="Exit preview" />
				)}
			</div>
		</main>
	);
}
