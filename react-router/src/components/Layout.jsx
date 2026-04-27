import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <div className="flex bg-black text-white px-4 py-2 gap-4 text-2xl">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact </Link>
        <Link to="/products">Products </Link>
        <div className="bg-amber-400"></div>
      </div>
      <Outlet />
    </div>
  );
}
