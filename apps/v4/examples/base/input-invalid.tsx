import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/styles/base-glass/ui/field"
import { Input } from "@/styles/base-glass/ui/input"

export function InputInvalid() {
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="input-invalid">Invalid Input</FieldLabel>
      <Input id="input-invalid" placeholder="Error" aria-invalid />
      <FieldDescription>
        This field contains validation errors.
      </FieldDescription>
    </Field>
  )
}
