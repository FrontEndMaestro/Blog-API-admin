import EditIcon from "@mui/icons-material/EditOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import styles from "../styles/postRow.module.css";
import { Link } from "react-router";
import endPoints from "../api/config";
import { getJwt } from "../api/localStorage";

function PostRow({ post, data, setData }) {
  let date = new Intl.DateTimeFormat("en-us", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.createdAt));

  return (
    <tr>
      <td className={styles["title"]}>
        <h3>{post.title}</h3>
      </td>
      <td>
        <span className={styles["status"]}>
          {post.published ? "Published" : "Draft"}
        </span>
      </td>
      <td>{date}</td>
      <td className={styles.actions}>
        <button>
          <Link to={`/edit/post/${post.id}`} state={post}>
            <EditIcon className={styles.icons} />
          </Link>
        </button>
        <button onClick={() => deletePost(post.id, data, setData)}>
          <DeleteIcon className={styles.icons} />
        </button>
      </td>
    </tr>
  );
}

async function deletePost(postId, data, setData) {
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.deletePost(postId),
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getJwt()}`,
        },
      },
    );

    console.log(response);
    if (response.status == 200) {
      let newData = data.filter((post) => post.id != postId);
      console.log(newData);
      setData(newData);
    }
  } catch (error) {
    console.log(error);
  }
}

export { PostRow };
