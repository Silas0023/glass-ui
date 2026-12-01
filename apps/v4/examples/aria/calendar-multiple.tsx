import { Calendar } from "@/styles/aria-glass/ui/calendar"
import { Card, CardContent } from "@/styles/aria-glass/ui/card"

export function CalendarMultiple() {
  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar selectionMode="multiple" />
      </CardContent>
    </Card>
  )
}
