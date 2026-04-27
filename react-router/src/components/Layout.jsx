import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <div className="flex bg-fuchsia-400 px-4 py-2 gap-4 text-2xl">
        <p>Navbar</p>
        <Link to="/about">About</Link>
        <p>Contact</p>
        <Link to="/products">Products </Link>
        <div className="bg-amber-400"></div>
      </div>
      <Outlet />
    </div>
  );
}
