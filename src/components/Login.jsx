import { useContext } from "react";
import endPoints from "../api/config";
import { storeJwt, storeUserId } from "../api/localStorage";
import { useOutletContext } from "react-router";

function Login() {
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
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <form onSubmit={logIn}>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
        <button type="submit">Log in</button>
      </form>
    </>
  );
}

export { Login };
