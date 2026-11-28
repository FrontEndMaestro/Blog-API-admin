import "./App.css";
import { Outlet } from "react-router";
import { SideBar } from "./components/SideBar";
import { getJwt } from "./api/localStorage";
import { Login } from "./components/Login";
import { useState } from "react";

function App() {
  if (getJwt() == null) return <Login />;

  return (
    <>
      <SideBar />
      <Outlet />
    </>
  );
}

export default App;
