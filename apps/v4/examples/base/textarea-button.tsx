import { Button } from "@/styles/base-glass/ui/button"
import { Textarea } from "@/styles/base-glass/ui/textarea"

export function TextareaButton() {
  return (
    <div className="grid w-full gap-2">
      <Textarea placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}
