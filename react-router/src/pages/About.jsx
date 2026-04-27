import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="text-center p-4 bg-amber-50 rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-2">About Us</h1>
      <p className="text-black">
        This is a simple React app demonstrating the use of React Router.
      </p>
      <div className="mt-4">
        <Link to="/home"> 🔙 Back to Home</Link>
      </div>
    </div>
  );
}
