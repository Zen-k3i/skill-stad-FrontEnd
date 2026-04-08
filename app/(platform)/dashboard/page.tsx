import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getDefaultContinueCourseId } from "@/lib/mock-data";
import { PlatformCourseCatalog } from "@/components/skill-stad/platform-course-catalog";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  const continueId = getDefaultContinueCourseId();
  const continueHref = continueId ? `/courses/${continueId}` : "/courses";

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="font-heading text-foreground mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
        Dashboard
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl text-sm leading-relaxed">
        Welcome back — explore everything on the platform or jump into a course
        you&apos;re taking.
      </p>

      <div className="flex flex-col gap-12">
        <section aria-labelledby="welcome-heading">
          <h2 id="welcome-heading" className="sr-only">
            Welcome
          </h2>
          <div className="overflow-hidden rounded-2xl border-0 bg-primary text-primary-foreground shadow-md">
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-primary-foreground/90 text-sm font-medium">
                  Welcome back
                </p>
                <p className="font-heading text-2xl font-semibold tracking-tight">
                  Jamie Lee
                </p>
                <Link
                  href={continueHref}
                  className="text-primary-foreground/90 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none"
                >
                  Continue your course
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <div
                className="bg-primary-foreground/10 relative hidden h-40 w-52 shrink-0 rounded-2xl sm:block"
                aria-hidden
              >
                <div className="absolute inset-0 flex items-end justify-center gap-2 pb-4">
                  <span className="bg-primary-foreground/20 h-20 w-12 rounded-lg" />
                  <span className="bg-primary-foreground/30 h-28 w-12 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="catalog-heading" className="space-y-2">
          <h2
            id="catalog-heading"
            className="font-heading text-foreground text-lg font-bold tracking-tight"
          >
            Explore courses
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl text-sm">
            Browse programs by topic — each card opens the full curriculum.
          </p>
          <PlatformCourseCatalog />
        </section>
      </div>
    </div>
  );
}
