import styles from "../styles/loading.module.css";

function LoadingComponent({ size }) {
  if (size == "small") {
    return (
      <>
        <div className={styles["small"]}></div>
      </>
    );
  } else {
    return (
      <>
        <p>big loading</p>
      </>
    );
  }
}

export { LoadingComponent };
