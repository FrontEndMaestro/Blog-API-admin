import { useLoaderData } from "react-router";
import styles from "../styles/comments.module.css";
import { useState } from "react";
import { CommentRow } from "./CommentRow";

function Comments() {
  const [comments, setComments] = useState(useLoaderData());

  return (
    <main className={styles["container"]}>
      <header>
        <hgroup>
          <h1>Manage Comments</h1>
          <p className={styles["description"]}>
            Review, edit, or remove comments across your published posts.
          </p>
        </hgroup>
      </header>

      {comments.length === 0 ? (
        <p className={styles["empty"]}>No comments yet.</p>
      ) : (
        <ul className={styles["list"]}>
          {comments.map((comment) => {
            return (
              <li key={comment.id}>
                <CommentRow
                  comment={comment}
                  setData={setComments}
                  data={comments}
                  blogDisplay={false}
                ></CommentRow>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

export { Comments };
