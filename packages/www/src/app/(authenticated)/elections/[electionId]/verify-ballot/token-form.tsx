"use client";

import { IconShieldCheck, IconZoomCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
		<Card className="w-full max-w-md">
			<CardHeader className="flex flex-col items-center gap-4 text-center">
				<div className="items-center">
					<div className="flex size-12 items-center justify-center rounded-full bg-muted">
						<IconShieldCheck size={24} className="text-muted-foreground" />
					</div>
				</div>
				<CardTitle className="text-xl font-semibold tracking-tight">
					Verify your ballot
				</CardTitle>
				<CardDescription>
					Enter the voting token you received when you cast your ballot to
					verify your vote was recorded correctly.
				</CardDescription>
			</CardHeader>
			<form onSubmit={handleSubmit}>
				<CardContent className="flex flex-col gap-2">
					<div className="flex flex-col gap-2 mb-4">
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
				<CardFooter className="justify-end">
					<Button type="submit">
						<IconZoomCheck />
						Verify
					</Button>
				</CardFooter>
			</form>
		</Card>
	);
}
