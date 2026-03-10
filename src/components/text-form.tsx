import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextForm({
	label,
	placeholder,
}: {
	label?: string;
	placeholder?: string;
}) {
	return (
		<Field className="">
			{label && <FieldLabel>{label}</FieldLabel>}

			<Textarea
				id="textarea-message"
				placeholder={placeholder ?? "Type your message here."}
			/>
		</Field>
	);
}
