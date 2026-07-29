import { createBrowserRouter } from "react-router";
import App from "./App";
import { Posts } from "./components/Posts";
import { CreatePost } from "./components/CreatePost";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        Component: Posts,
      },
      {
        path: "/create/post",
        Component: CreatePost,
      },
    ],
  },
]);

export default router;
