import { IconPlus } from "@tabler/icons-react"

import { Button } from "@/styles/radix-glass/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/styles/radix-glass/ui/button-group"

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Button</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
        <IconPlus />
      </Button>
    </ButtonGroup>
  )
}
