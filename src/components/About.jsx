// const About = () => {
//   return (
//     <section
//       id="about"
//       className="min-h-screen flex items-center justify-center px-4 py-20"
//     >
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
//           About Me
//         </h2>
//         <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
//           <p className="text-gray-300 text-lg leading-relaxed mb-6">
//             I'm a passionate Full Stack Developer with over 3 years of
//             experience building web applications. I love turning complex
//             problems into simple, beautiful, and intuitive solutions.
//           </p>
//           <p className="text-gray-300 text-lg leading-relaxed mb-6">
//             My expertise spans across modern web technologies, with a strong
//             focus on React.js, Node.js, and cloud technologies. I'm constantly
//             learning and staying up-to-date with the latest industry trends.
//           </p>
//           <p className="text-gray-300 text-lg leading-relaxed">
//             When I'm not coding, you can find me contributing to open-source
//             projects, writing technical blogs, or exploring new technologies
//             that can make a difference.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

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
            I'm a passionate Automation Engineer currently working at{" "}
            <span className="text-purple-400 font-semibold">
              99acres (InfoEdge)
            </span>
            , where I design automation systems that streamline workflows and
            eliminate manual tasks with 80-100% accuracy. My expertise lies in
            building data pipelines, LLM/AI integrations, and real-time
            monitoring dashboards.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Previously, I worked as a Full-Stack Developer at{" "}
            <span className="text-purple-400 font-semibold">Swiss Laces</span>,
            where I built a comprehensive product authentication platform using
            blockchain technology and QR codes. I also developed{" "}
            <span className="text-purple-400 font-semibold">Trust QR</span>, a
            revolutionary anti-counterfeiting solution combining blockchain and
            QR verification.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            My technical stack includes Python, JavaScript, Next.js, FastAPI,
            and modern automation tools. I specialize in building scalable web
            applications, automation systems, and blockchain-based solutions.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            I hold a{" "}
            <span className="text-purple-400 font-semibold">
              B.Tech in Computer Science & Engineering
            </span>{" "}
            from I.K.G. Punjab Technical University with a CGPA of 8.38. When
            I'm not coding, I enjoy solving problems on GeeksForGeeks (500+
            solved) and LeetCode (100+ solved), reading technical blogs, and
            participating in hackathons.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
