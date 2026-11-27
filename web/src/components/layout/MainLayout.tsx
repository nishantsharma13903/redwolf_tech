
import { Outlet } from "react-router-dom";
import Header from "./Header";

function MainLayout() {
  return (
    <div className="app-shell">
      <Header />

      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
