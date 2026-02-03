import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import BlogDetails from "../pages/BlogDetails";
import Author from "../pages/Author";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "blog/:id",
        element: <BlogDetails />,
      },
      {
        path: "author/:authorId",
        element: <Author />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
