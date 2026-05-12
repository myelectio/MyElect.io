"use client";

import { IconShieldCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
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

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const token = inputRef.current?.value.trim();
		if (!token) return;
		router.push(
			`/elections/${electionId}/verify-ballot?token=${encodeURIComponent(token)}`,
		);
	}

	return (
		<Card className="w-full max-w-md">
			<CardHeader className="items-center gap-2 text-center">
				<div className="flex size-12 items-center justify-center rounded-full bg-muted">
					<IconShieldCheck size={24} className="text-muted-foreground" />
				</div>
				<CardTitle>Verify your ballot</CardTitle>
				<CardDescription>
					Enter the voting token you received when you cast your ballot to
					verify your vote was recorded correctly.
				</CardDescription>
			</CardHeader>
			<form onSubmit={handleSubmit}>
				<CardContent className="flex flex-col gap-4">
					<div className="flex flex-col gap-1.5">
						<Label htmlFor="token">Voting token</Label>
						<Input
							id="token"
							ref={inputRef}
							placeholder="Paste your token here"
							autoComplete="off"
							spellCheck={false}
							className="font-mono text-sm"
						/>
					</div>
					{error && <p className="text-sm text-destructive">{error}</p>}
				</CardContent>
				<CardFooter className="justify-end">
					<Button type="submit">Verify</Button>
				</CardFooter>
			</form>
		</Card>
	);
}
