import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar(): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Elkatry</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg">
          <li className="hover:text-gray-200 duration-200">
            <Link to="/Home">Home</Link>
          </li>
          <li className="hover:text-gray-200 duration-200">
            <Link to="/About">About</Link>
          </li>
          <li className="hover:text-gray-200 duration-200">
            <Link to="/Gallery">Gallery</Link>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-blue-500 px-6 pb-4 space-y-3 text-lg">
          <li className="hover:text-gray-200 duration-200">
            <Link to="/Home">Home</Link>
          </li>
          <li className="hover:text-gray-200 duration-200">
            <Link to="/About">About</Link>
          </li>
          <li className="hover:text-gray-200 duration-200">
            <Link to="/Gallery">Gallery</Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
