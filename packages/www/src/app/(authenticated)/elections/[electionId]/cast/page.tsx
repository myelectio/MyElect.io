import { IconArrowLeft } from "@tabler/icons-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import monashLogo from "@/assets/monash-logo-mono.svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import getServerApi from "@/lib/api/server";
import { CastClientPage } from "./client-page";

export default async function Page({
	params,
}: PageProps<"/elections/[electionId]/cast">) {
	const { electionId } = await params;
	const api = await getServerApi();

	const [election, positions, candidates] = await Promise.all([
		api.elections[":electionId"]
			.$get({ param: { electionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			),
		api.elections[":electionId"].positions
			.$get({ param: { electionId } })
			.then((response) =>
				response.status === 200 ? response.json() : notFound(),
			),
		Promise.resolve([]), // api.elections.getCandidates({ electionId: electionIdInt }),
	]);

	return (
		<div className="grid min-h-svh lg:grid-cols-2 lg:h-svh">
			<div className="flex flex-col gap-4 p-8">
				<div className="flex gap-2 justify-start">
					<Button variant="ghost">
						<IconArrowLeft /> Back
					</Button>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-md">
						<div className="flex flex-col gap-6">
							<div className="flex flex-col items-start gap-1 text-start">
								<Image src={monashLogo} alt="Election icon" />
								<h2 className="text-3xl font-bold">{election.title}</h2>
								<p>Club #{election.clubId}</p>
								<p className="text-sm text-balance text-muted-foreground">
									{election.description}
								</p>
								<div className="flex w-full flex-wrap justify-start gap-2">
									{election.startedAt && (
										<Badge variant="secondary">
											Opens at{" "}
											{new Date(election.startedAt).toLocaleDateString()}
										</Badge>
									)}
									{election.endedAt && (
										<Badge variant="secondary">
											Closes at{" "}
											{new Date(election.endedAt).toLocaleDateString()}
										</Badge>
									)}
									<Badge variant="secondary">{election.status}</Badge>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="bg-muted dark:brightness-[0.2] dark:grayscale overflow-y-auto px-8">
				<CastClientPage positions={positions} candidates={candidates} />
			</div>
		</div>
	);
}
