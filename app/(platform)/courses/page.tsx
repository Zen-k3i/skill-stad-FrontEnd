import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { getCourseEnrollmentStats, getMyCourses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "My courses",
};

export default function CoursesPage() {
  const myCourses = getMyCourses();

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        My courses
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl text-sm leading-relaxed">
        Courses you&apos;re enrolled in. Open a path to follow lessons in order,
        pass assessments (≥ 80%), and move toward your certificate.
      </p>

      {myCourses.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-lg">No enrollments yet</CardTitle>
            <CardDescription>
              Browse the full catalog on your dashboard and join a skill path.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button render={<Link href="/dashboard" />}>Go to dashboard</Button>
          </CardFooter>
        </Card>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          {myCourses.map((course) => {
            const stats = getCourseEnrollmentStats(course.id);
            return (
            <li key={course.id}>
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <span className="bg-primary/10 text-primary inline-flex size-10 items-center justify-center rounded-xl">
                      <BookOpen className="size-5" aria-hidden />
                    </span>
                    <Badge variant="secondary">{course.level}</Badge>
                  </div>
                  <CardTitle className="font-heading text-xl leading-snug">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-muted-foreground">Your progress</span>
                    <span className="tabular-nums">{stats.progressPercent}%</span>
                  </div>
                  <Progress value={stats.progressPercent} className="h-2" />
                  <p className="text-muted-foreground text-xs">
                    {stats.lessonsDone} of {stats.lessonsTotal} lessons
                    completed
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    render={<Link href={`/courses/${course.id}`} />}
                  >
                    Open curriculum
                    <ArrowRight className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            </li>
          );
          })}
        </ul>
      )}
    </div>
  );
}
