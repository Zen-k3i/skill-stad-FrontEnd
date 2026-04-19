import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle, Lock, PlayCircle } from "lucide-react";

import {
  getCourse,
  getCourseEnrollmentStats,
  lessonsByCourse,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type Props = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: Props) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  return { title: course?.title ?? "Course" };
}

export default async function CourseDetailPage({ params }: Props) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();

  const lessons = lessonsByCourse[courseId] ?? [];
  const stats = getCourseEnrollmentStats(courseId);

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/courses" />}>
              Courses
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge>{course.level}</Badge>
          <span className="text-muted-foreground text-sm tabular-nums">
            {stats.lessonsDone}/{stats.lessonsTotal} lessons
          </span>
        </div>
        <h1 className="font-heading text-foreground mb-3 text-3xl font-semibold tracking-tight">
          {course.title}
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          {course.description} Complete each lesson, then pass the timed
          assessment (≥ 80%) to unlock the next step and count toward your
          certificate.
        </p>
        <div className="mt-6 max-w-md space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span>Course progress</span>
            <span className="tabular-nums">{stats.progressPercent}%</span>
          </div>
          <Progress value={stats.progressPercent} className="h-2.5" />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Curriculum</CardTitle>
          <CardDescription>
            Lessons are sequential. Finish the lesson content before starting the
            assessment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {lessons.map((lesson, index) => {
              const href = `/courses/${courseId}/lessons/${lesson.id}`;
              const locked = lesson.locked;
              return (
                <li key={lesson.id}>
                  <div className="border-border flex flex-wrap items-center gap-3 rounded-xl border p-4">
                    <span className="text-muted-foreground w-8 text-sm font-medium tabular-nums">
                      {index + 1}.
                    </span>
                    {lesson.completed ? (
                      <CheckCircle2
                        className="text-primary size-5 shrink-0"
                        aria-label="Completed"
                      />
                    ) : locked ? (
                      <Lock
                        className="text-muted-foreground size-5 shrink-0"
                        aria-label="Locked"
                      />
                    ) : (
                      <Circle
                        className="text-muted-foreground size-5 shrink-0"
                        aria-hidden
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{lesson.title}</p>
                      <p className="text-muted-foreground text-sm">
                        About {lesson.durationMin} min
                      </p>
                    </div>
                    {locked ? (
                      <Button disabled variant="secondary" size="sm">
                        Locked
                      </Button>
                    ) : (
                      <Button size="sm" render={<Link href={href} />}>
                        <PlayCircle className="size-4" />
                        Study
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
