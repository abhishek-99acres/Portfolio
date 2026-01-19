import skills from "../data/skills";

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
        {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"> */}
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-purple-400/20 transition-all hover:scale-105 shadow-lg"
            >
              <p className="text-gray-300 font-medium">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
