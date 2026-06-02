import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-indigo-600">
          Prominno
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-700">
          <li className="hover:text-indigo-600 cursor-pointer">Home</li>
          <li className="hover:text-indigo-600 cursor-pointer">About</li>
          <li className="hover:text-indigo-600 cursor-pointer">Services</li>
          <li className="hover:text-indigo-600 cursor-pointer">Blog</li>
          <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
        </ul>

        <button className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
          Get Started
        </button>

        <Menu className="md:hidden" />
      </div>
    </nav>
  );
};

export default Navbar;