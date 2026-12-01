import { Button } from "@/styles/base-glass/ui/button"
import { Field } from "@/styles/base-glass/ui/field"
import { Input } from "@/styles/base-glass/ui/input"

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="Search..." />
      <Button>Search</Button>
    </Field>
  )
}
