"use client";

import { IconTrash } from "@tabler/icons-react";
import { useTransition } from "react";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Button } from "@/components/ui/button";

type Props = {
	onConfirm: () => Promise<void> | void;
};

export function DeleteElectionButton({ onConfirm }: Props) {
	const [isPending, startTransition] = useTransition();

	return (
		<ConfirmationDialog
			title="Delete this election?"
			description="This permanently removes the election, its positions, and candidates. This action cannot be undone."
			confirmLabel="Delete election"
			onConfirm={() => startTransition(() => onConfirm())}
		>
			<Button variant="destructive" type="button" disabled={isPending}>
				<IconTrash /> Delete election
			</Button>
		</ConfirmationDialog>
	);
}
