import { configureStore } from "@reduxjs/toolkit";

import { courseApi } from "./feature/courses/courseApi";

export const makeStore = () => {
  return configureStore({
    reducer: { courseApi: courseApi.reducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(courseApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
