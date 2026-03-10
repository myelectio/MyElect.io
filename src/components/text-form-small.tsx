import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
	InputGroupText,
	InputGroupTextarea,
} from "@/components/ui/input-group";

export function TextFormSmall({
	label,
	placeholder,
}: {
	label?: string;
	placeholder?: string;
}) {
	return (
		<FieldGroup className="max-w-sm">
			<Field className="max-w-sm">
				<FieldLabel htmlFor="inline-end-input">{label}</FieldLabel>
				<InputGroup>
					<InputGroupInput
						id="inline-end-input"
						type="text"
						placeholder={placeholder}
					/>
				</InputGroup>
			</Field>
		</FieldGroup>
	);
}
