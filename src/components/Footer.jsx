import React from "react";

const Footer = () => {
  return (
    <>
     
      <div className="bg-orange-100 py-20 px-4 text-center">
        <p className="text-sm text-gray-500 mb-2">
          DON’T MISS ANYTHING
        </p>
        

        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Subscribe to the Createx School announcements
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-3 items-center">
          <input
            type="email"
            placeholder="Your working email"
           className="px-4 py-3 w-full md:w-80 rounded border outline-none"
          />
          <button className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 transition w-full md:w-auto">
            Subscribe
          </button>
          
        </div>
        <div className="hidden md:flex justify-between">
        <img src="kartinka.svg" alt=""/>
        <img src="kartinka.svg" alt="" />
        </div>
      </div>
    
      
      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">

          
          <div>
            <h2 className="text-white text-xl font-bold mb-3">
              CREATE<span className="text-red-500">X</span>
            </h2>
            <p className="text-sm">
              Createx Online School is a leader in online studying.
            </p>
          </div>

        
          <div>
            <h3 className="text-white mb-3">SITE MAP</h3>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Courses</li>
              <li>Events</li>
              <li>Blog</li>
              <li>Contacts</li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-white mb-3">COURSES</h3>
            <ul className="space-y-2 text-sm">
              <li>Marketing</li>
              <li>Management</li>
              <li>HR & Recruiting</li>
              <li>Design</li>
              <li>Development</li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-white mb-3">CONTACT US</h3>
            <p className="text-sm">(405) 555-0128</p>
            <p className="text-sm">hello@createx.com</p>
          </div>

        </div>

        
        <div className="text-center text-sm text-gray-500 mt-10">
          © All rights reserved. Made with ❤️ by Createx Studio
        </div>
      </footer>
    </>
  );
};

export default Footer;