import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Home is eager (first paint); other pages are code-split.
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects", lazy: async () => ({ Component: (await import("./pages/Projects")).default }) },
      { path: "projects/:slug", lazy: async () => ({ Component: (await import("./pages/ProjectDetail")).default }) },
      { path: "about", lazy: async () => ({ Component: (await import("./pages/About")).default }) },
      { path: "contact", lazy: async () => ({ Component: (await import("./pages/Contact")).default }) },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
