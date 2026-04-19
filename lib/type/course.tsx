export type CourseSummary = {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  level: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedCourses = {
  content: CourseSummary[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type GetCoursesArgs = {
  page: number;
  size: number;
};
