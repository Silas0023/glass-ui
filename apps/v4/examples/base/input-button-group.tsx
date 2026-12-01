import { Button } from "@/styles/base-glass/ui/button"
import { ButtonGroup } from "@/styles/base-glass/ui/button-group"
import { Field, FieldLabel } from "@/styles/base-glass/ui/field"
import { Input } from "@/styles/base-glass/ui/input"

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
