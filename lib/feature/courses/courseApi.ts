import { api } from "@/lib/api/api";
import { GetCoursesArgs, PaginatedCourses } from "@/lib/type/course";

type CoursesEnvelope = {
  data: PaginatedCourses;
};

export const courseApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<PaginatedCourses, GetCoursesArgs>({
      query: ({ page, size }) => ({
        url: "/courses",
        params: { page, size },
      }),
      transformResponse: (response: CoursesEnvelope) => response.data,
    }),
  }),
});

export const { useGetCoursesQuery } = courseApi;
