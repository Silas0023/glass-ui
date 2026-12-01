import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/styles/aria-glass/ui/button"
import { ButtonGroup } from "@/styles/aria-glass/ui/button-group"

export default function ButtonGroupOrientation() {
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label="Media controls"
      className="h-fit"
    >
      <Button variant="outline" size="icon">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}
