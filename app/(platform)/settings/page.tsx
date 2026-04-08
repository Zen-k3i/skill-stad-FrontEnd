import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const metadata = {
  title: "Profile & settings",
};

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Profile & settings
      </h1>
      <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
        Update how you appear across Skill-Stad and manage notification
        preferences. Same layout and components as the rest of the app.
      </p>

      <div className="space-y-2">
        <Card className="overflow-hidden border-0 bg-primary text-primary-foreground shadow-md">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-6">
            <Avatar className="size-16 border-2 border-white/30">
              <AvatarFallback className="bg-primary-foreground/15 text-primary-foreground text-lg font-semibold">
                JL
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-heading text-lg font-semibold">
                Jamie Lee Smith
              </p>
              <p className="text-primary-foreground/85 text-sm">
                jamie@example.edu
              </p>
              <p className="text-primary-foreground/75 mt-1 text-xs">
                Profile photo can be connected when your backend supports uploads.
              </p>
            </div>
          </CardContent>
        </Card>

        <form action="#" method="post" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Profile</CardTitle>
              <CardDescription>
                Name and email shown on dashboards, certificates, and messages.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="settings-name">Display name</Label>
                <Input
                  id="settings-name"
                  name="name"
                  defaultValue="Jamie Lee Smith"
                  autoComplete="name"
                  className="bg-muted/40 border-transparent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="settings-email">Email</Label>
                <Input
                  id="settings-email"
                  name="email"
                  type="email"
                  defaultValue="jamie@example.edu"
                  autoComplete="email"
                  className="bg-muted/40 border-transparent"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Notifications</CardTitle>
              <CardDescription>
                Exam reminders and lesson summaries.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="notify-exams" className="font-normal">
                  Exam date alerts
                </Label>
                <input
                  id="notify-exams"
                  name="notify_exams"
                  type="checkbox"
                  defaultChecked
                  className="border-input size-4 rounded border"
                  aria-describedby="notify-exams-hint"
                />
              </div>
              <p id="notify-exams-hint" className="text-muted-foreground text-xs">
                Email when international exams match your skills.
              </p>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="notify-lessons" className="font-normal">
                  Weekly lesson summary
                </Label>
                <input
                  id="notify-lessons"
                  name="notify_lessons"
                  type="checkbox"
                  className="border-input size-4 rounded border"
                />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="min-h-9">
            Save changes
          </Button>
        </form>
      </div>
    </div>
  );
}
