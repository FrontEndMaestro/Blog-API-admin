import EditIcon from "@mui/icons-material/EditOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import styles from "../styles/commentRow.module.css";
import { Link } from "react-router";

import endPoints from "../api/config";
import { getJwt } from "../api/localStorage";
import { useState } from "react";

function CommentRow({ comment, data, setData, blogDisplay }) {
  const [editState, setEditState] = useState(false);
  const [newText, setNewText] = useState(comment.text);
  let date = new Intl.DateTimeFormat("en-us", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(comment.createdAt));

  console.log(comment);

  return (
    <article className={styles.comment}>
      <header>
        {blogDisplay == false ? (
          <Link
            to={`/posts/${comment.postId}/comment/${comment.id}`}
            className={styles["link"]}
          >
            <h3>{comment.post.title}</h3>{" "}
          </Link>
        ) : (
          <></>
        )}

        <time dateTime={`{${comment.createdAt}`}>{date}</time>
      </header>
      {editState == true ? (
        <>
          <textarea
            rows={1}
            name="text"
            id="text"
            onChange={(e) => setNewText(e.target.value)}
            defaultValue={newText}
          ></textarea>
        </>
      ) : (
        <p>{comment.text}</p>
      )}

      <footer>
        {editState == true ? (
          <>
            <button
              className={styles["save-btn"]}
              onClick={() =>
                updateComment(newText, setEditState, comment, setData, data)
              }
            >
              Save
            </button>
            <button
              className={styles["cancel-btn"]}
              onClick={() => setEditState(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            {" "}
            <button onClick={() => editComment(setEditState, editState)}>
              <EditIcon className={styles.icons} />
            </button>
            <button onClick={() => deleteComment(comment.id, data, setData)}>
              <DeleteIcon className={styles.icons} />
            </button>
          </>
        )}
      </footer>
    </article>
  );
}

async function updateComment(newText, setEditState, comment, setData, data) {
  console.log("comment was", comment.id);
  if (newText != comment.text) {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.updateComment(comment.id),
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${getJwt()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: newText }),
      },
    );
    const json = await response.json();
    const newData = data.filter((element) => element.id != comment.id);

    setData([json.comment, ...newData]);
    //console.log({ ...newData, json });
  }
  setEditState(false);
}

function editComment(setEditState, editState) {
  editState == true ? setEditState(false) : setEditState(true);
}

async function deleteComment(commentId, data, setData) {
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.deleteComment(commentId),
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getJwt()}`,
        },
      },
    );

    console.log(response);
    if (response.status == 200) {
      let newData = data.filter((comment) => comment.id != commentId);
      console.log(newData);
      setData(newData);
    }
  } catch (error) {
    console.log(error);
  }
}

export { CommentRow };
