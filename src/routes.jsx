import { createBrowserRouter } from "react-router";
import App from "./App";
import { Posts } from "./components/Posts";
import { CreatePost } from "./components/CreatePost";
import { EditPost } from "./components/EditPost";
import { Login } from "./components/Login";

// using react router middleware implement logging authenticaion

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
      {
        path: "/edit/post/:postId",
        Component: EditPost,
      },
    ],
  },
  { path: "/login", Component: Login },
]);

export default router;
