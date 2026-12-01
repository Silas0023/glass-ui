import { ItalicIcon } from "lucide-react"

import { Toggle } from "@/styles/base-glass/ui/toggle"

export function ToggleText() {
  return (
    <Toggle aria-label="Toggle italic">
      <ItalicIcon />
      Italic
    </Toggle>
  )
}
