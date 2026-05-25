"use client";

import { IconArrowBackUp } from "@tabler/icons-react";
import { useTransition } from "react";
import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { Button } from "@/components/ui/button";

type Props = {
	onConfirm: () => Promise<void> | void;
};

export function RevertToDraftButton({ onConfirm }: Props) {
	const [isPending, startTransition] = useTransition();

	return (
		<ConfirmationDialog
			title="Revert this election back to draft?"
			description="Voters won't see the election until it is published again. You'll be able to edit positions, candidates, and the schedule."
			confirmLabel="Revert to draft"
			onConfirm={() => startTransition(() => onConfirm())}
		>
			<Button variant="outline" type="button" disabled={isPending}>
				<IconArrowBackUp /> Turn into draft
			</Button>
		</ConfirmationDialog>
	);
}
