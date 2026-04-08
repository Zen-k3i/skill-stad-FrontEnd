import { CalendarDays, Globe2 } from "lucide-react";

import { examEvents } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Exam updates",
};

export default function ExamsPage() {
  return (
    <div className="w-full max-w-none">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Upcoming exams
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl text-sm leading-relaxed">
        International certification and exam dates aligned with skills you are
        building — filter by relevance as your profile grows.
      </p>
      <ul className="space-y-4">
        {examEvents.map((e) => (
          <li key={e.id}>
            <Card>
              <CardHeader>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="font-normal">
                    <Globe2 className="size-3" aria-hidden />
                    {e.region}
                  </Badge>
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-sm">
                    <CalendarDays className="size-4" aria-hidden />
                    {e.date}
                  </span>
                </div>
                <CardTitle className="text-lg">{e.title}</CardTitle>
                <CardDescription className="flex flex-wrap gap-1.5">
                  {e.skillTags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Add this date to your calendar from the dashboard widget, or set
                reminders in your preferred app.
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
