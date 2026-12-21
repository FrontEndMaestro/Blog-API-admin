import endPoints from "./config";
import { getJwt, getUserId } from "./localStorage";

async function getPostsLoader() {
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.getAllPosts,
    );
    if (response.status >= 400) {
      throw new Error("Server Error");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

async function getUserCommentsAndPosts() {
  let userId = getUserId();
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.getUserComments(userId),
      { headers: { Authorization: `Bearer ${getJwt()}` } },
    );
    if (!response.ok) {
      throw Error("Invalid Response");
    }
    const responseJson = await response.json();
    return responseJson;
  } catch (error) {
    console.log(error);
  }
}

export { getPostsLoader, getUserCommentsAndPosts };
