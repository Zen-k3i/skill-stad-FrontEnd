import Link from "next/link";
import { notFound } from "next/navigation";

import { getCourse, lessonsByCourse } from "@/lib/mock-data";
import { AssessmentClient } from "@/components/skill-stad/assessment-client";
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
  const lesson = lessonsByCourse[courseId]?.find((l) => l.id === lessonId);
  return {
    title: lesson ? `Assessment · ${lesson.title}` : "Assessment",
  };
}

export default async function AssessmentPage({ params }: Props) {
  const { courseId, lessonId } = await params;
  const course = getCourse(courseId);
  const lesson = lessonsByCourse[courseId]?.find((l) => l.id === lessonId);
  if (!course || !lesson || lesson.locked) notFound();

  return (
    <div className="mx-auto max-w-2xl">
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
            <BreadcrumbLink
              render={
                <Link href={`/courses/${courseId}/lessons/${lessonId}`} />
              }
            >
              {lesson.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Assessment</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <AssessmentClient
        courseTitle={course.title}
        lessonTitle={lesson.title}
        backHref={`/courses/${courseId}/lessons/${lessonId}`}
        certificateHintHref="/certificates"
      />
    </div>
  );
}
