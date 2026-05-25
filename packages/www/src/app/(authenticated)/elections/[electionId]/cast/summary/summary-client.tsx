"use client";

import type {
	ElectionCandidateWithId,
	ElectionPositionWithId,
} from "@myelect.io/client";
import {
	IconArrowLeft,
	IconCancel,
	IconCheck,
	IconCopy,
	IconSend,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { getVotingToken, submitBallot } from "../actions";
import { useAnswer } from "../form";

type PositionWithCandidates = Pick<
	ElectionPositionWithId,
	"id" | "title" | "method"
> & {
	candidates: ElectionCandidateWithId[];
};

interface SummaryClientProps {
	electionId: string;
	positions: PositionWithCandidates[];
}

export function SummaryClient({ electionId, positions }: SummaryClientProps) {
	const { answers, deletePositionAnswers } = useAnswer();
	const [isPending, startTransition] = useTransition();
	const [token, setToken] = useState<string | null>(null);
	const [showDialog, setShowDialog] = useState(false);
	const [copied, setCopied] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [tokenCancelled, setTokenCancelled] = useState(false);

	function getCandidateName(positionId: number, candidateId: number): string {
		const position = positions.find((p) => p.id === positionId);
		const candidate = position?.candidates.find(
			(c) => c.userId === candidateId,
		);
		if (!candidate) return `#${candidateId}`;
		return `${candidate.user.firstName} ${candidate.user.lastName}`;
	}

	function handleRequestToken() {
		setError(null);
		startTransition(async () => {
			const result = await getVotingToken(electionId);
			if ("error" in result) {
				setError(result.error);
				return;
			}
			setToken(result.token);
			setShowDialog(true);
		});
	}

	function handleCopy() {
		if (!token) return;
		navigator.clipboard.writeText(token).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		});
	}

	function handleCancel() {
		setShowDialog(false);
		setToken(null);
		setTokenCancelled(true);
	}

	function handleSubmit() {
		if (!token) return;
		setError(null);
		startTransition(async () => {
			positions.map((position) => deletePositionAnswers(position.id));
			const result = await submitBallot(electionId, token, answers);
			if (result && "error" in result) {
				setShowDialog(false);
				setError(result.error);
			}
		});
	}

	const lastPositionId = positions[positions.length - 1]?.id;

	return (
		<div className="w-full flex flex-col gap-8">
			<div>
				<h2 className="text-2xl tracking-tight font-semibold">
					Review your ballot
				</h2>
				<p className="text-sm text-muted-foreground mt-1">
					Check your selections before submitting. You can go back to change any
					answer.
				</p>
			</div>

			<div className="flex flex-col gap-4">
				{positions.map((position) => {
					const positionAnswers = answers.filter(
						(a) => a.positionId === position.id,
					);
					const isAnswered = !!positionAnswers.length;

					return (
						<Card key={position.id}>
							<CardHeader className="pb-2">
								<div className="flex items-center justify-between">
									<CardTitle className="text-base">{position.title}</CardTitle>
									<Link
										href={`/elections/${electionId}/cast/positions/${position.id}`}
										className="text-xs text-primary hover:underline"
									>
										Edit
									</Link>
								</div>
								<CardDescription>
									{position.method === "PREFERENTIAL"
										? "Preferential voting"
										: "Single choice"}
								</CardDescription>
							</CardHeader>
							<CardContent>
								{isAnswered ? (
									position.method === "PREFERENTIAL" ? (
										<ol className="flex flex-col gap-1.5">
											{positionAnswers.map((a, index) => (
												<li
													key={a.candidateId}
													className="flex items-center gap-3"
												>
													<span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
														{index + 1}
													</span>
													<span className="text-sm">
														{getCandidateName(a.positionId, a.candidateId)}
													</span>
												</li>
											))}
										</ol>
									) : position.method === "PLURALITY" ? (
										<p className="text-sm">
											{getCandidateName(
												positionAnswers[0]?.positionId ?? -1,
												positionAnswers[0]?.candidateId ?? -1,
											)}
										</p>
									) : (
										void (position.method satisfies never)
									)
								) : (
									<p className="text-sm text-muted-foreground italic">
										Not answered
									</p>
								)}
							</CardContent>
						</Card>
					);
				})}
			</div>

			{tokenCancelled && (
				<p className="text-sm text-amber-600 dark:text-amber-400">
					Your voting token was issued but not used. Please contact the election
					administrator if you are unable to submit your ballot.
				</p>
			)}

			{error && <p className="text-sm text-destructive">{error}</p>}

			<Separator />

			<div className="flex justify-between items-center">
				<Button
					variant="outline"
					nativeButton={false}
					render={
						<Link
							href={`/elections/${electionId}/cast/positions/${lastPositionId}`}
						/>
					}
				>
					<IconArrowLeft />
					Back
				</Button>
				<Button
					onClick={handleRequestToken}
					disabled={isPending || tokenCancelled}
				>
					{isPending ? (
						<>
							<Spinner />
							Please wait...
						</>
					) : (
						<>
							<IconSend />
							Submit ballot
						</>
					)}
				</Button>
			</div>

			<Dialog
				open={showDialog}
				onOpenChange={(open) => {
					if (!open) handleCancel();
				}}
			>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Save your voting token</DialogTitle>
						<DialogDescription>
							This token is your only proof of participation and can be used to
							verify your ballot after the election ends. It cannot be recovered
							once you leave this page.
						</DialogDescription>
					</DialogHeader>

					<div className="flex items-center gap-2">
						<code className="flex-1 rounded-md bg-muted px-3 py-2 text-xs font-mono break-all">
							{token}
						</code>
						<Button
							type="button"
							variant="outline"
							size="icon"
							onClick={handleCopy}
							aria-label="Copy token"
						>
							{copied ? (
								<IconCheck size={16} className="text-green-600" />
							) : (
								<IconCopy size={16} />
							)}
						</Button>
					</div>

					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={handleCancel}
							disabled={isPending}
						>
							<IconCancel />
							Cancel
						</Button>
						<Button onClick={handleSubmit} disabled={isPending}>
							{isPending ? (
								<>
									<Spinner /> Submitting...
								</>
							) : (
								<>
									<IconSend /> I have saved my token&mdash;Submit
								</>
							)}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
