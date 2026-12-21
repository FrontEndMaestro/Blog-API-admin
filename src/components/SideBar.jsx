import styles from "../styles/sidebar.module.css";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import CommentIcon from "@mui/icons-material/Comment";
import { Link } from "react-router";
import { clearJwt } from "../api/localStorage";
function SideBar({ setLoggedIn }) {
  function logOut() {
    clearJwt();
    setLoggedIn(false);
  }
  return (
    <aside className={styles["side-bar"]}>
      <header>
        <h1>Yomu</h1>
      </header>
      <nav>
        <Link to={"/"}>
          <LibraryBooksIcon /> Post
        </Link>
        <Link to={"/comments"}>
          <CommentIcon /> Comments
        </Link>

        <button className={styles["log-out"]} onClick={logOut}>
          Log Out
        </button>
      </nav>
    </aside>
  );
}

export { SideBar };
