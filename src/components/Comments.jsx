import { useLoaderData } from "react-router";
import styles from "../styles/comments.module.css";
import { useState } from "react";
import { CommentRow } from "./CommentRow";

function Comments() {
  const [comments, setComments] = useState(useLoaderData());
  console.log(comments);
  //style and display comments to the user
  return (
    <main className={styles["container"]}>
      <ul>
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
    </main>
  );
}

export { Comments };
