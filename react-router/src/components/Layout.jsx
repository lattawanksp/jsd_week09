import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="bg-fuchsia-400">
      Navbar
      <div className="bg-amber-400">
        <Outlet />
      </div>
    </div>
  );
}
