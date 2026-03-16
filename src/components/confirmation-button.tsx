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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ConfirmationButton({
	label,
	clickFunction,
}: {
	label: String;
	clickFunction: () => void;
}) {
	return (
		<Dialog>
			<form>
				<DialogTrigger>
					<Button variant="destructive">Remove {label} </Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-sm">
					<DialogHeader>
						<DialogTitle>Are you sure to remove {label}?</DialogTitle>
						<DialogDescription>Changes cannot be undo.</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<DialogClose>
							<Button variant="outline">Cancel</Button>
						</DialogClose>
						<Button variant="destructive" onClick={clickFunction}>
							Remove
						</Button>
					</DialogFooter>
				</DialogContent>
			</form>
		</Dialog>
	);
}
