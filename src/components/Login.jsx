import { useNavigate } from "react-router";
import endPoints from "../api/config";
import { storeJwt, storeUserId } from "../api/localStorage";
import styles from "../styles/login.module.css";

function Login() {
  const navigate = useNavigate();
  async function logIn(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    try {
      const response = await fetch(
        import.meta.env.VITE_BASE_URL + endPoints.login,
        {
          method: "POST",
          body: JSON.stringify(Object.fromEntries(form)),
          headers: { "Content-type": "application/json" },
        },
      );
      if (!response.ok) {
        console.log(await response.json());
      } else {
        let responseObject = await response.json();
        storeJwt(responseObject.token);
        storeUserId(responseObject.userId);

        console.log("user id is", responseObject.userId);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section className={styles["section"]}>
      <h1 className={styles["heading"]}>Yomu</h1>
      <h2 className={styles["second-heading"]}>Login to your account</h2>
      <form onSubmit={logIn}>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
        <button type="submit">Log in</button>
      </form>
    </section>
  );
}

export { Login };
