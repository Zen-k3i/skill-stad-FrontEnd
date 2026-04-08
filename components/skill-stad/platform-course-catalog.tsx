import Image from "next/image";
import Link from "next/link";

import type { CourseSummary } from "@/lib/mock-data";
import { courseCatalogSections, getCoursesInSection } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

function CatalogCourseCard({ course }: { course: CourseSummary }) {
  return (
    <li>
      <Link
        href={`/courses/${course.id}`}
        className="group border-border bg-card focus-visible:ring-ring block overflow-hidden rounded-xl border transition-colors hover:border-primary/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <article>
          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <Image
              src={course.thumbnailUrl}
              alt=""
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {course.catalogBadge ? (
              <span className="border-border bg-background/95 text-foreground absolute top-2 right-2 rounded-md border px-2 py-0.5 text-xs font-medium shadow-sm">
                {course.catalogBadge}
              </span>
            ) : null}
          </div>
          <div className="space-y-2 p-3">
            <div className="flex items-center gap-2">
              <span
                className="bg-muted text-muted-foreground flex size-6 shrink-0 items-center justify-center rounded text-[10px] font-bold tracking-tight"
                aria-hidden
              >
                {course.providerInitials}
              </span>
              <span className="text-muted-foreground truncate text-xs">
                {course.providerName}
              </span>
            </div>
            <h3 className="text-foreground group-hover:text-primary line-clamp-2 min-h-10 text-sm font-semibold leading-snug transition-colors">
              {course.title}
            </h3>
            <p className="text-muted-foreground text-xs">
              {course.catalogKind}
            </p>
          </div>
        </article>
      </Link>
    </li>
  );
}

export function PlatformCourseCatalog() {
  return (
    <div className="space-y-12">
      {courseCatalogSections.map((section) => {
        const sectionCourses = getCoursesInSection(section.id);
        if (sectionCourses.length === 0) return null;

        return (
          <section
            key={section.id}
            aria-labelledby={`section-${section.id}`}
            className="space-y-4"
          >
            <h2
              id={`section-${section.id}`}
              className="font-heading text-foreground text-lg font-bold tracking-tight"
            >
              {section.title}
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sectionCourses.map((course) => (
                <CatalogCourseCard key={course.id} course={course} />
              ))}
            </ul>
            <div className="flex justify-center pt-2">
              <Button
                variant="outline"
                className="text-primary border-primary/30 hover:bg-primary/5 min-w-40"
                render={<Link href="/courses" />}
              >
                Show more
              </Button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
