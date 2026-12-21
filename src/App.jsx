import "./App.css";
import { Outlet } from "react-router";
import { SideBar } from "./components/SideBar";
import { getJwt } from "./api/localStorage";
import { Navigate } from "react-router";
import { useState } from "react";
function App() {
  const [loggedIn, setLoggedIn] = useState(() =>
    getJwt() != null ? true : false,
  );
  if (!loggedIn) return <Navigate to="/login" />;

  return (
    <>
      <SideBar setLoggedIn={setLoggedIn} />
      <Outlet />
    </>
  );
}

export default App;
