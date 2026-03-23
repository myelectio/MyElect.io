"use client";

import { IconAlertTriangle, IconCheck } from "@tabler/icons-react";
import Link from "next/link";
import { redirect, useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { candidates } from "@/data/candidates";
import { VotingMethod } from "@/model/schema";

const VALID_METHODS = Object.values(VotingMethod)
	.filter((v): v is string => typeof v === "string")
	.map((v) => v.toLowerCase());

export default function ConfirmationPage() {
	const { electionId } = useParams<{ electionId: string }>();
	const searchParams = useSearchParams();
	const method = searchParams.get("method");
	const voteRaw = searchParams.get("vote");

	const [submittedAt, setSubmittedAt] = useState<Date | null>(null);

	if (!method || !voteRaw || !VALID_METHODS.includes(method)) {
		redirect("/cast");
	}

	const voteCodes =
		method === "preferential"
			? voteRaw
					.split(",")
					.map((c) => c.trim())
					.filter(Boolean)
			: [voteRaw.trim()];
	// TODO: replace candidates lookup with real election candidates fetched from DB by electionId
	const voteNames = voteCodes.map(
		(code) => candidates.find((c) => c.code === code)?.name ?? "Unknown",
	);

	if (voteNames.some((name) => name === "Unknown")) {
		redirect("/cast");
	}

	function handleSubmit() {
		if (submittedAt) return;
		// TODO: call server action to persist vote to DB, validate token, and check election is still open
		setSubmittedAt(new Date());
	}

	if (submittedAt) {
		return (
			<div className="flex min-h-svh items-center justify-center p-8">
				<Card className="w-full max-w-md text-center">
					<CardHeader className="items-center gap-2">
						<div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
							<IconCheck size={28} />
						</div>
						<CardTitle>Your vote has been recorded</CardTitle>
						<CardDescription>
							Submitted at{" "}
							{submittedAt.toLocaleTimeString([], {
								hour: "2-digit",
								minute: "2-digit",
							})}
							,{" "}
							{submittedAt.toLocaleDateString([], {
								day: "numeric",
								month: "short",
								year: "numeric",
							})}
						</CardDescription>
					</CardHeader>
					<CardFooter className="justify-center">
						<Button render={<Link href="/dashboard" />} nativeButton={false}>
							Return to dashboard
						</Button>
					</CardFooter>
				</Card>
			</div>
		);
	}

	return (
		<div className="flex min-h-svh items-center justify-center p-8">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>Confirm your vote</CardTitle>
					{/* TODO: replace with real election title from DB */}
					<CardDescription>%ELECTION_TITLE%</CardDescription>
				</CardHeader>
				<CardContent className="flex flex-col gap-4">
					<p className="text-sm font-medium text-muted-foreground">
						{method === "preferential" ? "Your ranking" : "You voted for"}
					</p>
					{method === "preferential" ? (
						<ol className="flex flex-col gap-2">
							{voteNames.map((name, index) => (
								<li key={voteCodes[index]} className="flex items-center gap-3">
									<span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
										{index + 1}
									</span>
									<span className="text-sm font-medium">{name}</span>
								</li>
							))}
						</ol>
					) : (
						<p className="text-base font-semibold">{voteNames[0]}</p>
					)}
					<Separator />
					<p className="flex items-center gap-2 text-xs text-muted-foreground">
						<IconAlertTriangle size={14} className="shrink-0" />
						This action cannot be undone.
					</p>
				</CardContent>
				<CardFooter className="justify-end gap-2">
					<Button
						variant="outline"
						render={
							<Link
								href={`/elections/${electionId}/cast?restore=${encodeURIComponent(voteRaw)}&method=${method}`}
							/>
						}
						nativeButton={false}
					>
						Cancel
					</Button>
					<Button onClick={handleSubmit}>Submit vote</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
