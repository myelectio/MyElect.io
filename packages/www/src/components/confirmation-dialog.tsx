"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { IconCancel } from "@tabler/icons-react";

interface ConfirmationDialogProps {
	title: string;
	description?: string;
	confirmLabel?: string;
	onConfirm: () => void;
	children: ReactElement;
}

export function ConfirmationDialog({
	title,
	description = "This action cannot be undone.",
	confirmLabel = "Confirm",
	onConfirm,
	children,
}: ConfirmationDialogProps) {
	const [open, setOpen] = useState(false);

	function handleConfirm() {
		onConfirm();
		setOpen(false);
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger render={children} />
			<DialogContent className="sm:max-w-sm" showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					{description && <DialogDescription>{description}</DialogDescription>}
				</DialogHeader>
				<DialogFooter>
					<DialogClose render={<Button variant="outline" />}>
						<IconCancel />
						Cancel
					</DialogClose>
					<Button variant="destructive" onClick={handleConfirm}>
						{confirmLabel}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
