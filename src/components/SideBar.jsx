import styles from "../styles/sidebar.module.css";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import CommentIcon from "@mui/icons-material/Comment";
import { Link } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
function SideBar() {
  return (
    <aside className={styles["side-bar"]}>
      <header>
        <h1>Yomu</h1>
      </header>
      <nav>
        <Link to={"/"}>
          <LibraryBooksIcon /> Post
        </Link>
        <Link to={"posts/"}>
          <CommentIcon /> Comments
        </Link>

        <a href="">
          <ArrowBackIcon />
          Back to Website
        </a>
      </nav>
    </aside>
  );
}

export { SideBar };
