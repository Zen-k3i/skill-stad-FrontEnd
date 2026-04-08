import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, FileText } from "lucide-react";

import { getCourse, lessonsByCourse } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type Props = {
  params: Promise<{ courseId: string; lessonId: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { courseId, lessonId } = await params;
  const course = getCourse(courseId);
  const lesson = lessonsByCourse[courseId]?.find((l) => l.id === lessonId);
  return { title: lesson ? `${lesson.title} · ${course?.title}` : "Lesson" };
}

export default async function LessonPage({ params }: Props) {
  const { courseId, lessonId } = await params;
  const course = getCourse(courseId);
  const lesson = lessonsByCourse[courseId]?.find((l) => l.id === lessonId);
  if (!course || !lesson || lesson.locked) notFound();

  const assessmentHref = `/courses/${courseId}/lessons/${lessonId}/assessment`;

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
            <BreadcrumbLink render={<Link href={`/courses/${courseId}`} />}>
              {course.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{lesson.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <article>
        <header className="mb-8">
          <p className="text-primary mb-2 text-sm font-semibold">Lesson</p>
          <h1 className="font-heading text-foreground mb-4 text-3xl font-semibold tracking-tight">
            {lesson.title}
          </h1>
          <div className="text-muted-foreground flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden />
              ~{lesson.durationMin} minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="size-4" aria-hidden />
              Reading + exercises
            </span>
          </div>
        </header>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Study content</CardTitle>
            <CardDescription>
              Placeholder lesson body — replace with video, docs, or embedded
              editor from your CMS.
            </CardDescription>
          </CardHeader>
          <CardContent className="max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              This screen represents <strong>course study</strong>: structured
              materials for the skill you selected. When learners finish reading
              or watching, they proceed to a <strong>timed assessment</strong>.
              Late submissions are rejected automatically so everyone stays on
              the same rules.
            </p>
            <Separator className="my-6" />
            <ul className="text-muted-foreground space-y-2 text-sm leading-relaxed">
              <li>Learning objectives align with the next quiz.</li>
              <li>Progress is saved when the assessment is passed (≥ 80%).</li>
              <li>
                After all lessons and projects, learners earn a certificate.
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="bg-muted/50 flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">Ready for the assessment?</p>
            <p className="text-muted-foreground text-sm">
              Timer starts when you begin. You need 80% or higher to pass.
            </p>
          </div>
          <Button render={<Link href={assessmentHref} />}>
            Start assessment
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </article>
    </div>
  );
}
