import { useEffect, useState } from "react";
import styles from "../styles/posts.module.css";
import endPoints from "../api/config";
import { PostRow } from "./PostRow";
import { Link } from "react-router";
import { getJwt, getUserId } from "../api/localStorage";
import { Login } from "./Login";

function Posts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const response = await fetch(
          import.meta.env.VITE_BASE_URL + endPoints.getUserPost(getUserId()),
          {
            signal: abortController.signal,
          },
        );
        if (response.status >= 400) {
          throw new Error("Server Error");
        }
        const data = await response.json();
        setData(data.posts);
        console.log(data.posts);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    }

    fetchData();

    return () => {
      abortController.abort();
    };
  }, []);

  return (
    <main className={styles["container"]}>
      <header>
        <hgroup className={styles["heading-wrapper"]}>
          <h1>Manage Posts</h1>
          <p className={styles["description"]}>
            Manage your published editorial content and drafts from a central
            hub.
          </p>
        </hgroup>

        <Link to={"/create/post"} className={styles["new-post-btn"]}>
          + Create New Post
        </Link>
      </header>

      {loading ? (
        <p>...loading</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Status</th>
              <th scope="col">Date Published</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((post) => {
              return (
                <PostRow
                  key={post.id}
                  post={post}
                  data={data}
                  setData={setData}
                ></PostRow>
              );
            })}
          </tbody>
        </table>
      )}
    </main>
  );
}

export { Posts };
