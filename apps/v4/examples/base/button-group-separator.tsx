import { Button } from "@/styles/base-glass/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/styles/base-glass/ui/button-group"

export default function ButtonGroupSeparatorDemo() {
  return (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        Paste
      </Button>
    </ButtonGroup>
  )
}
