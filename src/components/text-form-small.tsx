import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";

export function TextFormSmall({
  label,
  placeholder,
  value,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <Field className="max-w-sm">
      <Field className="max-w-sm">
        <FieldLabel htmlFor="inline-end-input">{label}</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="inline-end-input"
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
          />
        </InputGroup>
      </Field>
    </Field>
  );
}
