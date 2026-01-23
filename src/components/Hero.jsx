import React, { useState, useEffect, useRef } from "react";
import { Download } from "lucide-react";
import socialLinks from "../data/socialLinks";
import getTotalExperience from "../utils/experince_calculation"

// const Hero = () => {
//   const handleDownloadResume = () => {
//     const link = document.createElement("a");
//     link.href = "/Abhishek Kumar.pdf";
//     link.download = "Abhishek Kumar.pdf";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <section
//       id="home"
//       className="min-h-screen flex items-center justify-center pt-16 px-4"
//     >
//       <div className="max-w-4xl mx-auto text-center">
//         <div className="mb-8">
//           <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
//             AK
//           </div>
//         </div>
//         <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
//           Hi, I'm{" "}
//           <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Abhishek Kumar
//           </span>
//         </h1>
//         <p className="text-xl md:text-2xl text-gray-300 mb-8">
//           Python Developer | Full Stack Developer | Problem Solver | Tech
//           Enthusiast
//         </p>
//         <div className="flex flex-wrap justify-center gap-4 mb-8">
//           <button
//             onClick={handleDownloadResume}
//             className="flex items-center cursor-pointer space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl"
//           >
//             <Download size={20} />
//             <span>Download Resume</span>
//           </button>
//           <button
//             onClick={() => scrollToSection("contact")}
//             className="px-6 py-3 border-2 border-purple-400 text-purple-400 rounded-lg hover:bg-purple-400/10 transition-all cursor-pointer"
//           >
//             Get In Touch
//           </button>
//         </div>
//         <div className="flex justify-center space-x-6">
//           {socialLinks.map((social, idx) => (
//             <a
//               key={idx}
//               href={social.url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-400 hover:text-purple-400 transition-colors"
//               aria-label={social.label}
//             >
//               <social.icon size={24} />
//             </a>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Abhishek Kumar.pdf";
    link.download = "Abhishek Kumar.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
            AK
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Abhishek Kumar
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-2">
          Automation Engineer | Full-Stack Developer | Python Expert
        </p>
        <p className="text-lg text-purple-400 font-semibold mb-4">
          {getTotalExperience()}+ years of professional experience
        </p>
        <p className="text-lg text-gray-400 mb-8 flex items-center justify-center gap-2">
          <span>📍 Noida, Uttar Pradesh, India</span>
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={handleDownloadResume}
            className="flex cursor-pointer items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl"
          >
            <Download size={20} />
            <span>Download Resume</span>
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="cursor-pointer px-6 py-3 border-2 border-purple-400 text-purple-400 rounded-lg hover:bg-purple-400/10 transition-all"
          >
            Get In Touch
          </button>
        </div>
        <div className="flex justify-center space-x-6">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              aria-label={social.label}
              title={social.label}
            >
              <social.icon size={24} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
