import { Button } from "@/styles/aria-glass/ui/button"
import { Field } from "@/styles/aria-glass/ui/field"
import { Input } from "@/styles/aria-glass/ui/input"

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="Search..." />
      <Button>Search</Button>
    </Field>
  )
}
