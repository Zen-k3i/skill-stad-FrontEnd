import { MapPin } from "lucide-react";

import { schools } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "School recommendations",
};

export default function SchoolsPage() {
  return (
    <div className="w-full max-w-none">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Schools & in-person options
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl text-sm leading-relaxed">
        Prefer real-time, in-person classes? Explore partner institutions that
        offer programs matching your Skill-Stad courses.
      </p>
      <ul className="space-y-4">
        {schools.map((s) => (
          <li key={s.id}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{s.name}</CardTitle>
                <CardDescription className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  {s.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {s.programs.map((p) => (
                  <Badge key={p} variant="secondary">
                    {p}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
