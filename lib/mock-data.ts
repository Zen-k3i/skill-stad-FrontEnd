export type CourseSectionId = "data" | "web" | "design";

export type CatalogBadge = "Free" | "Free Trial" | "New";

export type CatalogKind = "Course" | "Guided Project";

export type CourseSummary = {
  id: string;
  title: string;
  description: string;
  skillTag: string;
  progressPercent: number;
  lessonsTotal: number;
  lessonsDone: number;
  /** Dashboard catalog grid */
  sectionId: CourseSectionId;
  thumbnailUrl: string;
  providerName: string;
  providerInitials: string;
  catalogBadge?: CatalogBadge;
  catalogKind: CatalogKind;
};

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
  category: "Backend" | "DevOps" | "Database" | "Frontend" | "Security" | "Data";
};

export const courseCatalogSections: {
  id: CourseSectionId;
  title: string;
}[] = [
  { id: "data", title: "Popular in Data Science" },
  { id: "web", title: "Popular in Web Development" },
  { id: "design", title: "Design & UX" },
];

export const courses: CourseSummary[] = [
  {
    id: "full-stack-js",
    title: "Full-stack JavaScript",
    description: "Node, React, and deployment — from first route to production.",
    skillTag: "JavaScript",
    progressPercent: 42,
    lessonsTotal: 24,
    lessonsDone: 10,
    sectionId: "web",
    thumbnailUrl: "https://picsum.photos/seed/skillstad-fs/640/360",
    providerName: "Skill-Stad",
    providerInitials: "SS",
    catalogBadge: "Free Trial",
    catalogKind: "Course",
  },
  {
    id: "ux-ui-foundations",
    title: "UX/UI foundations",
    description: "Research, wireframes, and accessible interface patterns.",
    skillTag: "UX/UI",
    progressPercent: 0,
    lessonsTotal: 18,
    lessonsDone: 0,
    sectionId: "design",
    thumbnailUrl: "https://picsum.photos/seed/skillstad-ux/640/360",
    providerName: "Skill-Stad",
    providerInitials: "SS",
    catalogBadge: "Free",
    catalogKind: "Guided Project",
  },
  {
    id: "data-analysis-python",
    title: "Data analysis with Python",
    description: "Pandas, visualization, and communicating insights.",
    skillTag: "Data",
    progressPercent: 78,
    lessonsTotal: 16,
    lessonsDone: 12,
    sectionId: "data",
    thumbnailUrl: "https://picsum.photos/seed/skillstad-data/640/360",
    providerName: "Skill-Stad",
    providerInitials: "SS",
    catalogBadge: "Free Trial",
    catalogKind: "Course",
  },
  {
    id: "ml-fundamentals",
    title: "Machine learning fundamentals",
    description: "Models, evaluation, and responsible use of ML in products.",
    skillTag: "Data",
    progressPercent: 0,
    lessonsTotal: 20,
    lessonsDone: 0,
    sectionId: "data",
    thumbnailUrl: "https://picsum.photos/seed/skillstad-ml/640/360",
    providerName: "Skill-Stad",
    providerInitials: "SS",
    catalogBadge: "Free",
    catalogKind: "Course",
  },
  {
    id: "devops-fundamentals",
    title: "DevOps & cloud basics",
    description: "CI/CD, containers, and deploying with confidence.",
    skillTag: "DevOps",
    progressPercent: 0,
    lessonsTotal: 14,
    lessonsDone: 0,
    sectionId: "web",
    thumbnailUrl: "https://picsum.photos/seed/skillstad-devops/640/360",
    providerName: "Skill-Stad",
    providerInitials: "SS",
    catalogBadge: "New",
    catalogKind: "Course",
  },
];

export function getCoursesInSection(sectionId: CourseSectionId): CourseSummary[] {
  return courses.filter((c) => c.sectionId === sectionId);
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
