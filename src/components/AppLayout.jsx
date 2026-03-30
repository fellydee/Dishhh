import { Outlet } from "react-router-dom";
import { useDishApp } from "../context/DishAppContext";
import Toast from "./Toast";

function AppLayout() {
  const { toast } = useDishApp();

  return (
    <main className="app-shell">
      <div className="device-wrap">
        <div className="device">
          <div className="notch" />
          <Toast message={toast} />
          <section className="screen active">
            <Outlet />
          </section>
        </div>
      </div>
    </main>
  );
}

export default AppLayout;
