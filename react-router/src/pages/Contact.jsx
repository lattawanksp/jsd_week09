import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") return;

    setItems([...items, inputValue]);
    setInputValue("");
  };

  return (
    <div className="p-4 flex flex-col items-center justify-center gap-4">
      <h1 className=" text-5xl font-bold mb-4">Contact Page</h1>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="type anything..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-900 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>
      <ul className="list-disc pl-5">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <div className="mt-4">
        <Link to="/home"> 🔙 Back to Home</Link>
      </div>
    </div>
  );
}
