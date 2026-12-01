import { Button } from "@/styles/radix-glass/ui/button"
import { Field } from "@/styles/radix-glass/ui/field"
import { Input } from "@/styles/radix-glass/ui/input"

export function InputInline() {
  return (
    <Field orientation="horizontal">
      <Input type="search" placeholder="Search..." />
      <Button>Search</Button>
    </Field>
  )
}
