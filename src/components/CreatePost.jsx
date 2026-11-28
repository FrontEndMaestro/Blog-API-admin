import { Editor } from "@tinymce/tinymce-react";
import styles from "../styles/createPost.module.css";
import { useRef, useState } from "react";
import endPoints from "../api/config";
import { useNavigate } from "react-router";
import { LoadingComponent } from "./LoadingComponent";
import { getJwt } from "../api/localStorage";

function CreatePost() {
  let navigate = useNavigate();
  const [fileData, setFileData] = useState("");
  const [loading, setLoading] = useState(false);
  const editorRef = useRef(null);

  function previewImage(event) {
    if (event.target.files) {
      const file = event.target.files[0];
      console.log("file", file);
      setFileData(URL.createObjectURL(file));
    } else {
      setFileData("");
    }
  }

  async function submitForm(e) {
    setLoading(true);
    console.log("attached jwt is", getJwt());
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    formData.append("text", editorRef.current.getContent());
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.createPost,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${getJwt()}`,
        },

        body: formData,
      },
    );
    console.log(response);
    navigate("/");
  }

  return (
    <main className={styles["container"]}>
      <header>
        <h1>New Post</h1>
        <button type="submit" form="create">
          {loading == false ? "Create" : <LoadingComponent size={"small"} />}
        </button>
      </header>
      <form
        className={styles["content-wrapper"]}
        id="create"
        onSubmit={submitForm}
      >
        <section>
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            className={styles["title-input"]}
            required
          />
          <Editor
            apiKey={import.meta.env.VITE_TINY_API_KEY}
            onInit={(_evt, editor) => (editorRef.current = editor)}
            placeholder="<p>Write your content here...</p>"
            init={{
              height: 500,
              content_css: "/tinyMCE.css",
              menubar: false,
              statusbar: false,
              plugins: [
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "preview",
                "help",
                "wordcount",
              ],
              toolbar:
                "undo redo | blocks | " +
                "bold italic | alignleft aligncenter " +
                "alignright alignjustify | bullist numlist outdent indent | " +
                "removeformat | help",
              content_style:
                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
            }}
          />
        </section>
        <aside>
          <h2>FEATURED IMAGE</h2>
          <label htmlFor="photo">
            <span className={styles["cloud-icon"]}></span>
            Upload Cover
          </label>
          <input
            type="file"
            accept="jpg,jpeg"
            className={styles["file-input"]}
            name="photo"
            id="photo"
            onChange={previewImage}
            required
          />

          {fileData != "" ? (
            <img src={fileData} alt="" className={styles.preview} />
          ) : (
            <></>
          )}

          {/*<div
            className={`${styles["file-display"]}
              ${filename != "" ? styles["border"] : ""}
              `}
          >
            {filename}
          </div>*/}

          <div className={styles["icons-wrapper"]}>
            <label htmlFor="publish">Public Access</label>
            <input type="checkbox" id="publish" name="publish" value="yes" />
          </div>
        </aside>
      </form>
    </main>
  );
}

export { CreatePost };
