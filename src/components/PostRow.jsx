import EditIcon from "@mui/icons-material/EditOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import styles from "../styles/postRow.module.css";

function PostRow({ post }) {
  let date = new Intl.DateTimeFormat("en-us", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.createdAt));
  console.log("published", post.published);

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
          <EditIcon className={styles.icons} />
        </button>
        <button>
          <DeleteIcon className={styles.icons} />
        </button>
      </td>
    </tr>
  );
}

export { PostRow };
