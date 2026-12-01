import { SearchIcon } from "lucide-react"

import { Button } from "@/styles/radix-glass/ui/button"
import { ButtonGroup } from "@/styles/radix-glass/ui/button-group"
import { Input } from "@/styles/radix-glass/ui/input"

export default function ButtonGroupInput() {
  return (
    <ButtonGroup>
      <Input placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  )
}
