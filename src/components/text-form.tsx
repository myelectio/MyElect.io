import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function TextForm({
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
    <Field className="">
      {label && <FieldLabel>{label}</FieldLabel>}
      <Textarea
        id="textarea-message"
        placeholder={placeholder ?? "Type your message here."}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </Field>
  );
}
