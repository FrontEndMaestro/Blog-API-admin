import {  useState } from "react";
import styles from "../styles/posts.module.css";
import { PostRow } from "./PostRow";
import { Link, useLoaderData } from "react-router";

function Posts() {
  const postData = useLoaderData();
  const [data, setData] = useState(postData);
  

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
    </main>
  );
}

export { Posts };
