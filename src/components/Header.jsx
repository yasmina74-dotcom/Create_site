import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b relative bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        
        
        <div className="text-xl font-bold cursor-pointer">
          CREATE<span className="text-red-500">X</span>
        </div>

   
        <nav className="hidden md:flex gap-6 text-gray-700">
          <a href="#">About Us</a>
          <a href="#">Courses</a>
          <a href="#" className="text-red-500">Events</a>
          <a href="#">Blog</a>
          <a href="#">Contacts</a>
        </nav>



        <div className="hidden md:flex items-center gap-6">
          <button className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600 transition">
            Get consultation
          </button>

          <div className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <span>Log in / Register</span>
          </div>
        </div>

        
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4 bg-white shadow-lg">
          <a href="#">About Us</a>
          <a href="#">Courses</a>
          <a href="#" className="text-red-500">Events</a>
          <a href="#">Blog</a>
          <a href="#">Contacts</a>

          <button className="bg-orange-500 text-white py-3 rounded-md mt-2">
            Get consultation
          </button>

          <span className="text-gray-700 cursor-pointer">
            Log in / Register
          </span>
        </div>
      )}
    </header>
  );
};

export default Header;