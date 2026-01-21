import workExperience from "../data/experiences";

const WorkExperience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Work Experience
        </h2>
        <div className="space-y-8">
          {workExperience.map((job, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl hover:shadow-purple-500/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {job.role}
                  </h3>
                  <p className="text-purple-400 font-semibold text-lg">
                    {job.company}
                  </p>
                </div>
                <span className="text-gray-400 text-sm md:text-base mt-2 md:mt-0">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2 mb-4">
                {job.description.map((point, pointIdx) => (
                  <li key={pointIdx} className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {job.tech.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 bg-purple-400/20 text-purple-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;