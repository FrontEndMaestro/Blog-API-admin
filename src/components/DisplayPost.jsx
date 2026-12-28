import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import endPoints from "../api/config";
import styles from "../styles/displayPost.module.css";
import { CommentRow } from "./CommentRow";

function DisplayPost() {
  const [comments, setComments] = useState([]);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { postId, commentId } = useParams();


  useEffect(() => {
    let ignore = false;

    fetch(import.meta.env.VITE_BASE_URL + endPoints.getPost(postId))
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("Server Error");
        }
        return response.json();
      })
      .then((data) => {
        if (!ignore) setPost(data);
      });

    fetch(import.meta.env.VITE_BASE_URL + endPoints.getPostComments(postId))
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("Server Error");
        }
        return response.json();
      })
      .then((data) => {
        if (!ignore) setComments(data);
        console.log(data);
      })
      .finally(() => setLoading(false));

    return () => {
      ignore = true;
    };
  }, [postId]);

  console.log("comments in state are", comments);

  if (!post) return <p className={styles["loading"]}>Loading post...</p>;

  return (
    <main className={styles["page"]}>
      <Link to="/comments" className={styles["back-link"]}>
        Back to Comments
      </Link>
      <article className={styles["main-content"]}>
        <header>
          <h1>{post.title}</h1>
          <div className={styles["header-wrapper"]}>
            <h2>{post.author.name}</h2>
            <span>
              {new Intl.DateTimeFormat("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }).format(new Date(post.createdAt))}
            </span>
          </div>
        </header>
        <hr className={styles["divider"]} />
        {post.pictureUrl && (
          <img src={post.pictureUrl} alt="" className={styles["main-pic"]} />
        )}
        <section className={styles["text"]}>
          <div dangerouslySetInnerHTML={{ __html: post.text }}></div>
        </section>

        <hr className={styles["divider"]} />
        <section className={styles["comment-section"]}>
          <h2>Comments</h2>
          {loading == true ? (
            <p className={styles["empty"]}>Loading...</p>
          ) : comments.length === 0 ? (
            <p className={styles["empty"]}>No comments yet.</p>
          ) : (
            comments.map((comment) => {
              if (comment.id == commentId) {
                return (
                  <CommentRow
                    comment={comment}
                    data={comments}
                    setData={setComments}
                    key={comment.id}
                    blogDisplay={true}
                  ></CommentRow>
                );
              }

              return (
                <article key={comment.id} className={styles["container"]}>
                  <header>
                    <h3>{comment.author.name}</h3>
                    <p>
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }).format(new Date(comment.createdAt))}
                    </p>
                  </header>

                  <div className={styles["wrapper"]}>
                    <p>{comment.text}</p>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </article>
    </main>
  );
}

export { DisplayPost };
