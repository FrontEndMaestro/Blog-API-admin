import { createBrowserRouter } from "react-router";
import App from "./App";
import { Posts } from "./components/Posts";
import { CreatePost } from "./components/CreatePost";
import { EditPost } from "./components/EditPost";
import { Login } from "./components/Login";
import fetchData from "./api/fetchPosts";
import { Comments } from "./components/Comments";
import { getUserCommentsAndPosts } from "./api/getPostsLoader";
import { DisplayPost } from "./components/DisplayPost";

// using react router middleware implement logging authenticaion

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        loader: fetchData,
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
      {
        path: "/comments",
        loader: getUserCommentsAndPosts,
        Component: Comments,
      },
    ],
  },
  { path: "/login", Component: Login },
  {
    path: "/posts/:postId/comment/:commentId",
    Component: DisplayPost,
  },
]);

export default router;
