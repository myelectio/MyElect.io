"use client";

import {
	IconArrowBackUp,
	IconShieldCheck,
	IconZoomCheck,
} from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface TokenFormProps {
	electionId: string;
	error?: string;
}

export function TokenForm({ electionId, error }: TokenFormProps) {
	const router = useRouter();
	const inputRef = useRef<HTMLInputElement>(null);

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const token = inputRef.current?.value.trim();
		if (!token) return;
		router.push(
			`/elections/${electionId}/verify-ballot?token=${encodeURIComponent(token)}`,
		);
	}

	return (
		<div className="w-full max-w-lg flex flex-col gap-8">
			<Card>
				<CardHeader className="flex flex-col items-center gap-2 text-center">
					<IconShieldCheck size={48} />
					<CardTitle className="text-2xl font-semibold tracking-tight">
						Verify ballot
					</CardTitle>
					<CardDescription className="text-balance">
						Enter the voting token you received when you cast your vote to
						verify if your ballot was recorded correctly
					</CardDescription>
				</CardHeader>
			</Card>
			<form className="flex flex-col gap-8" onSubmit={handleSubmit}>
				<Card>
					<CardContent className="flex flex-col gap-2">
						<div className="flex flex-col gap-2">
							<Label className="mb-1" htmlFor="token">
								Voting token
							</Label>
							<Input
								id="token"
								ref={inputRef}
								placeholder="Paste your token here"
								autoComplete="off"
								spellCheck={false}
								className="font-mono text-sm"
							/>
							{error && <p className="text-sm text-destructive">{error}</p>}
						</div>
					</CardContent>
				</Card>

				<Separator />

				<div className="flex justify-between items-center">
					<Button
						variant="outline"
						nativeButton={false}
						render={<Link href={`/elections/${electionId}`} />}
					>
						<IconArrowBackUp />
						Return to election
					</Button>
					<Button type="submit">
						<IconZoomCheck />
						Verify
					</Button>
				</div>
			</form>
		</div>
	);
}
