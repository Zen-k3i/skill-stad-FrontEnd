"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useGetCoursesQuery } from "@/lib/feature/courses/courseApi";
import { CourseSummary } from "@/lib/type/course";

const PAGE_SIZE = 100;
const SECTION_PAGE_SIZE = 4;
const LEVEL_SECTIONS = [
  { key: "beginner", title: "Beginner" },
  { key: "intermediate", title: "Intermediate" },
  { key: "advance", title: "Advance" },
] as const;

export function PlatformCourseCatalog() {
  const [page, setPage] = useState(0);
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const mergedPagesRef = useRef<Set<number>>(new Set());
  const [visibleByLevel, setVisibleByLevel] = useState<
    Record<(typeof LEVEL_SECTIONS)[number]["key"], number>
  >({
    beginner: SECTION_PAGE_SIZE,
    intermediate: SECTION_PAGE_SIZE,
    advance: SECTION_PAGE_SIZE,
  });
  const { data, isLoading, isFetching, isError } = useGetCoursesQuery({
    page,
    size: PAGE_SIZE,
  });
  console.log(data);

  useEffect(() => {
    if (!data || mergedPagesRef.current.has(data.page)) return;
    mergedPagesRef.current.add(data.page);
    setCourses((prev) =>
      data.page === 0 ? data.content : [...prev, ...data.content],
    );
  }, [data]);

  const hasMore =
    data != null && courses.length < data.totalElements && data.totalPages > 0;

  const coursesByLevel: Record<
    (typeof LEVEL_SECTIONS)[number]["key"],
    CourseSummary[]
  > = {
    beginner: [],
    intermediate: [],
    advance: [],
  };

  for (const course of courses) {
    const level = course.level.trim().toLowerCase();
    if (level.startsWith("beg")) {
      coursesByLevel.beginner.push(course);
      continue;
    }
    if (level.startsWith("int")) {
      coursesByLevel.intermediate.push(course);
      continue;
    }
    coursesByLevel.advance.push(course);
  }

  const showMoreInSection = (
    level: (typeof LEVEL_SECTIONS)[number]["key"],
    sectionTotal: number,
  ) => {
    const visible = visibleByLevel[level];
    if (visible < sectionTotal) {
      setVisibleByLevel((prev) => ({
        ...prev,
        [level]: prev[level] + SECTION_PAGE_SIZE,
      }));
      return;
    }
    if (hasMore && !isFetching) {
      setPage((p) => p + 1);
    }
  };

  if (isError) {
    return (
      <p className="text-destructive text-sm" role="alert">
        Could not load courses. Please try again later.
      </p>
    );
  }

  if (isLoading && courses.length === 0) {
    return (
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: PAGE_SIZE }).map((_, i) => (
          <li
            key={i}
            className="border-border bg-muted/40 h-[280px] animate-pulse rounded-xl border"
          />
        ))}
      </ul>
    );
  }

  if (courses.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">No courses to show yet.</p>
    );
  }

  return (
    <div className="space-y-12">
      {LEVEL_SECTIONS.map((section) => {
        const sectionCourses = coursesByLevel[section.key];
        const visible = visibleByLevel[section.key];
        const visibleCourses = sectionCourses.slice(0, visible);
        const canShowMore = visible < sectionCourses.length || hasMore;

        if (sectionCourses.length === 0 && !hasMore) return null;

        return (
          <section key={section.key} className="space-y-4">
            <h3 className="font-heading text-foreground text-lg font-bold tracking-tight">
              {section.title}
            </h3>
            {visibleCourses.length > 0 ? (
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {visibleCourses.map((course, index) => (
                  <li key={`${course.id}-${course.slug}`}>
                    <Link
                      href={`/courses/${course.id}`}
                      className="group border-border bg-card focus-visible:ring-ring block overflow-hidden rounded-xl border transition-colors hover:border-primary/25 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      <article>
                        <div className="relative aspect-video w-full overflow-hidden bg-muted">
                          <Image
                            src={course.image || "/placeholder.jpg"}
                            alt=""
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            loading={index === 0 ? "eager" : "lazy"}
                          />
                          {!course.published && (
                            <span className="border-border bg-background/95 text-foreground absolute top-2 right-2 rounded-md border px-2 py-0.5 text-xs font-medium shadow-sm">
                              Draft
                            </span>
                          )}
                        </div>
                        <div className="space-y-2 p-3">
                          <div className="flex items-center gap-2">
                            <span
                              className="bg-muted text-muted-foreground flex size-6 shrink-0 items-center justify-center rounded text-[10px] font-bold tracking-tight"
                              aria-hidden
                            >
                              SS
                            </span>
                            <span className="text-muted-foreground truncate text-xs">
                              Skill-Stad
                            </span>
                          </div>
                          <h4 className="text-foreground group-hover:text-primary line-clamp-2 min-h-10 text-sm font-semibold leading-snug transition-colors">
                            {course.title}
                          </h4>
                          <p className="text-muted-foreground text-xs">
                            {course.level}
                          </p>
                        </div>
                      </article>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">
                No {section.title.toLowerCase()} courses yet.
              </p>
            )}
            {canShowMore && (
              <div className="flex justify-center pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="text-primary border-primary/30 hover:bg-primary/5 min-w-40"
                  disabled={isFetching}
                  onClick={() =>
                    showMoreInSection(section.key, sectionCourses.length)
                  }
                >
                  {isFetching ? "Loading..." : "Show more"}
                </Button>
              </div>
            )}
          </section>
        );
      })}
      {isFetching && (
        <div className="flex justify-center pt-1">
          <p className="text-muted-foreground text-sm">
            Loading more courses...
          </p>
        </div>
      )}
    </div>
  );
}
