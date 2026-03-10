import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextFormSmall({
	label,
	placeholder,
}: {
	label?: string;
	placeholder?: string;
}) {
	return (
		<Field className="px-4 py-2 w-full">
			{label && <FieldLabel>{label}</FieldLabel>}

			<Textarea
				id="textarea-message"
				placeholder={placeholder ?? "Type your message here."}
			/>
		</Field>
	);
}
