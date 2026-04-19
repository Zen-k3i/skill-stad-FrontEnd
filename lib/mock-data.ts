import { CourseSummary } from "./type/course";

export type CourseSectionId = "data" | "web" | "design";

export type LessonItem = {
  id: string;
  title: string;
  durationMin: number;
  locked: boolean;
  completed: boolean;
};

export type ResourceItem = {
  id: string;
  title: string;
  techTag: string;
  type: "Video" | "Doc" | "Repo";
  category:
    | "Backend"
    | "DevOps"
    | "Database"
    | "Frontend"
    | "Security"
    | "Data";
};

export const courseCatalogSections: {
  id: CourseSectionId;
  title: string;
}[] = [
  { id: "data", title: "Popular in Data Science" },
  { id: "web", title: "Popular in Web Development" },
  { id: "design", title: "Design & UX" },
];

/** Which catalog section a course appears under (not part of API `CourseSummary`). */
export const courseSectionByCourseId: Record<string, CourseSectionId> = {
  "full-stack-js": "web",
  "ux-ui-foundations": "design",
  "data-analysis-python": "data",
  "ml-fundamentals": "data",
  "devops-fundamentals": "web",
};

export const courses: CourseSummary[] = [
  {
    id: "full-stack-js",
    title: "Full-stack JavaScript",
    slug: "full-stack-js",
    description:
      "Node, React, and deployment — from first route to production.",
    image: "https://picsum.photos/seed/skillstad-fs/640/360",
    level: "Intermediate",
    published: true,
    createdAt: "2025-06-01T08:00:00.000Z",
    updatedAt: "2026-03-10T14:30:00.000Z",
  },
  {
    id: "ux-ui-foundations",
    title: "UX/UI foundations",
    slug: "ux-ui-foundations",
    description: "Research, wireframes, and accessible interface patterns.",
    image: "https://picsum.photos/seed/skillstad-ux/640/360",
    level: "Beginner",
    published: true,
    createdAt: "2025-07-12T10:00:00.000Z",
    updatedAt: "2026-01-20T09:15:00.000Z",
  },
  {
    id: "data-analysis-python",
    title: "Data analysis with Python",
    slug: "data-analysis-python",
    description: "Pandas, visualization, and communicating insights.",
    image: "https://picsum.photos/seed/skillstad-data/640/360",
    level: "Beginner",
    published: true,
    createdAt: "2025-05-20T07:00:00.000Z",
    updatedAt: "2026-02-28T11:00:00.000Z",
  },
  {
    id: "ml-fundamentals",
    title: "Machine learning fundamentals",
    slug: "ml-fundamentals",
    description: "Models, evaluation, and responsible use of ML in products.",
    image: "https://picsum.photos/seed/skillstad-ml/640/360",
    level: "Intermediate",
    published: true,
    createdAt: "2025-08-01T12:00:00.000Z",
    updatedAt: "2026-04-01T16:45:00.000Z",
  },
  {
    id: "devops-fundamentals",
    title: "DevOps & cloud basics",
    slug: "devops-fundamentals",
    description: "CI/CD, containers, and deploying with confidence.",
    image: "https://picsum.photos/seed/skillstad-devops/640/360",
    level: "Beginner",
    published: true,
    createdAt: "2025-09-15T09:30:00.000Z",
    updatedAt: "2026-03-22T08:00:00.000Z",
  },
];

/** Mock enrollment progress for dashboard / my-courses (separate from API course payload). */
export const courseEnrollmentByCourseId: Record<
  string,
  { progressPercent: number; lessonsDone: number; lessonsTotal: number }
> = {
  "full-stack-js": {
    progressPercent: 42,
    lessonsDone: 10,
    lessonsTotal: 24,
  },
  "ux-ui-foundations": {
    progressPercent: 0,
    lessonsDone: 0,
    lessonsTotal: 18,
  },
  "data-analysis-python": {
    progressPercent: 78,
    lessonsDone: 12,
    lessonsTotal: 16,
  },
  "ml-fundamentals": {
    progressPercent: 0,
    lessonsDone: 0,
    lessonsTotal: 20,
  },
  "devops-fundamentals": {
    progressPercent: 0,
    lessonsDone: 0,
    lessonsTotal: 14,
  },
};

export function getCourseEnrollmentStats(courseId: string) {
  return (
    courseEnrollmentByCourseId[courseId] ?? {
      progressPercent: 0,
      lessonsDone: 0,
      lessonsTotal: 0,
    }
  );
}

export function getCoursesInSection(
  sectionId: CourseSectionId,
): CourseSummary[] {
  return courses.filter((c) => courseSectionByCourseId[c.id] === sectionId);
}

export function getCourse(id: string): CourseSummary | undefined {
  return courses.find((c) => c.id === id);
}

/** Courses the signed-in user is enrolled in (swap for API / session later). */
export const myEnrolledCourseIds: readonly string[] = [
  "full-stack-js",
  "data-analysis-python",
];

export function getMyCourses(): CourseSummary[] {
  return courses.filter((c) => myEnrolledCourseIds.includes(c.id));
}

/** First enrolled course for “continue learning” links (dashboard welcome). */
export function getDefaultContinueCourseId(): string | undefined {
  return myEnrolledCourseIds[0];
}

export const lessonsByCourse: Record<string, LessonItem[]> = {
  "full-stack-js": [
    {
      id: "js-values-variables",
      title: "JS values and variables",
      durationMin: 25,
      locked: false,
      completed: true,
    },
    {
      id: "async-await",
      title: "Async patterns & fetch",
      durationMin: 40,
      locked: false,
      completed: false,
    },
    {
      id: "express-apis",
      title: "REST APIs with Express",
      durationMin: 55,
      locked: true,
      completed: false,
    },
  ],
  "ml-fundamentals": [],
  "devops-fundamentals": [],
};

export const resources: ResourceItem[] = [
  {
    id: "1",
    title: "Spring Boot reference",
    techTag: "Spring Boot",
    type: "Doc",
    category: "Backend",
  },
  {
    id: "2",
    title: "Docker compose in production",
    techTag: "Docker",
    type: "Video",
    category: "DevOps",
  },
  {
    id: "3",
    title: "Postgres indexing playbook",
    techTag: "PostgreSQL",
    type: "Doc",
    category: "Database",
  },
  {
    id: "4",
    title: "Accessible React patterns",
    techTag: "React",
    type: "Repo",
    category: "Frontend",
  },
  {
    id: "5",
    title: "OWASP ASVS overview",
    techTag: "Security",
    type: "Doc",
    category: "Security",
  },
];

export const examEvents = [
  {
    id: "e1",
    title: "AWS Certified Developer",
    date: "2026-05-12",
    region: "Global",
    skillTags: ["Cloud", "Backend"],
  },
  {
    id: "e2",
    title: "Certified Kubernetes Administrator",
    date: "2026-06-03",
    region: "APAC",
    skillTags: ["DevOps"],
  },
];

export const schools = [
  {
    id: "s1",
    name: "Tech Institute Central",
    location: "Phnom Penh",
    programs: ["Full-stack", "Data"],
  },
  {
    id: "s2",
    name: "Digital Skills Academy",
    location: "Siem Reap",
    programs: ["UX/UI", "Cybersecurity"],
  },
];
