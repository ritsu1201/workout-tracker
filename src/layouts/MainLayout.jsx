import { Outlet, useLocation } from "react-router";
import { useState } from "react";
import Header from "../components/Header";
import { RecordContext } from "../context/RecordContext";
import "../css/MainLayout.css";

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [record, setRecord] = useState(() => {
    return JSON.parse(localStorage.getItem("workoutRecord")) || [];
  });
  return (
    <div className="main-layout">
      <RecordContext.Provider value={{ record, setRecord }}>
        <Header location={location} open={open} setOpen={setOpen} />
        <Outlet />
      </RecordContext.Provider>
    </div>
  );
}
