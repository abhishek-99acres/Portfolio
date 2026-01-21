import skills from "../data/skills";

// const Skills = () => {
//   return (
//     <section
//       id="skills"
//       className="min-h-screen flex items-center justify-center px-4 py-20"
//     >
//       <div className="max-w-5xl mx-auto w-full">
//         <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
//           Skills & Technologies
//         </h2>
//         {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"> */}
//         <div className="flex flex-wrap justify-center gap-4">
//           {skills.map((skill, idx) => (
//             <div
//               key={idx}
//               className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-purple-400/20 transition-all hover:scale-105 shadow-lg"
//             >
//               <p className="text-gray-300 font-medium">{skill}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Skills & Technologies
        </h2>

        <div className="space-y-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">
              Programming Languages
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skills.languages.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-slate-700/50 rounded-lg p-3 text-center hover:bg-purple-400/20 transition-all hover:scale-105"
                >
                  <p className="text-gray-300 font-medium">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">
              Frameworks & Libraries
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {skills.frameworks.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-slate-700/50 rounded-lg p-3 text-center hover:bg-purple-400/20 transition-all hover:scale-105"
                >
                  <p className="text-gray-300 font-medium">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">
              Tools & Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skills.tools.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-slate-700/50 rounded-lg p-3 text-center hover:bg-purple-400/20 transition-all hover:scale-105"
                >
                  <p className="text-gray-300 font-medium">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
