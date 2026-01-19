const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
          About Me
        </h2>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I'm a passionate Full Stack Developer with over 3 years of
            experience building web applications. I love turning complex
            problems into simple, beautiful, and intuitive solutions.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            My expertise spans across modern web technologies, with a strong
            focus on React.js, Node.js, and cloud technologies. I'm constantly
            learning and staying up-to-date with the latest industry trends.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            When I'm not coding, you can find me contributing to open-source
            projects, writing technical blogs, or exploring new technologies
            that can make a difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;