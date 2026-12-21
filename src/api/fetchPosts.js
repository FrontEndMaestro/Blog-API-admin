import { getUserId } from "./localStorage";
import endPoints from "./config";
export default async function fetchData() {
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.getUserPost(getUserId()),
    );
    if (response.status >= 400) {
      throw new Error("Server Error");
    }
    const data = await response.json();
    console.log(data.posts);
    return data.posts;
  } catch (error) {
    console.log(error);
  }
}
