import React, { useState, useEffect, useRef } from "react";
import navItems from "../data/navItems";
import { Menu, X } from "lucide-react";
import scrollToSection from "../utils/scrollToSection";

// const Navbar = ({ activeSection, isMenuOpen, setIsMenuOpen }) => {
//   return (
//     <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm shadow-lg z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Abhishek Kumar
//           </div>

//           <div className="hidden md:flex space-x-8">
//             {navItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => scrollToSection(item.id)}
//                 className={`flex cursor-pointer items-center space-x-1 px-3 py-2 rounded-md transition-all ${
//                   activeSection === item.id
//                     ? "text-purple-400 bg-purple-400/10"
//                     : "text-gray-300 hover:text-purple-400"
//                 }`}
//               >
//                 <item.icon size={18} />
//                 <span>{item.label}</span>
//               </button>
//             ))}
//           </div>

//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden text-gray-300 hover:text-purple-400"
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="md:hidden bg-slate-800/95 backdrop-blur-sm">
//           {navItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => {
//                 scrollToSection(item.id);
//                 setIsMenuOpen(false);
//               }}
//               className="w-full flex items-center space-x-2 px-4 py-3 text-gray-300 hover:bg-purple-400/10 hover:text-purple-400 transition-all"
//             >
//               <item.icon size={18} />
//               <span>{item.label}</span>
//             </button>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

const Navbar = ({ activeSection, isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            <button
              onClick={() => scrollToSection("home")}
              className="cursor-pointer"
            >
              Abhishek Kumar
            </button>
          </div>

          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`cursor-pointer flex items-center space-x-1 px-3 py-2 rounded-md transition-all text-sm ${
                  activeSection === item.id
                    ? "text-purple-400 bg-purple-400/10"
                    : "text-gray-300 hover:text-purple-400"
                }`}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-300 hover:text-purple-400"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-800/95 backdrop-blur-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id);
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center space-x-2 px-4 py-3 text-gray-300 hover:bg-purple-400/10 hover:text-purple-400 transition-all"
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
