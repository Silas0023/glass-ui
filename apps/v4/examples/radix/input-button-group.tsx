import { Button } from "@/styles/radix-glass/ui/button"
import { ButtonGroup } from "@/styles/radix-glass/ui/button-group"
import { Field, FieldLabel } from "@/styles/radix-glass/ui/field"
import { Input } from "@/styles/radix-glass/ui/input"

export function InputButtonGroup() {
  return (
    <Field>
      <FieldLabel htmlFor="input-button-group">Search</FieldLabel>
      <ButtonGroup>
        <Input id="input-button-group" placeholder="Type to search..." />
        <Button variant="outline">Search</Button>
      </ButtonGroup>
    </Field>
  )
}
