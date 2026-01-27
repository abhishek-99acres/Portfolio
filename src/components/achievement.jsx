import achievements from "../data/achievements";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Achievements
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl hover:shadow-purple-500/20 transition-all hover:scale-105 text-center"
            >
              <achievement.icon
                size={48}
                className="mx-auto mb-4 text-purple-400"
              />
              <h3 className="text-2xl font-bold text-white mb-2">
                {achievement.platform}
              </h3>
              <p className="text-xl text-purple-400 font-semibold mb-2">
                {achievement.achievement}
              </p>
              <p className="text-gray-400">{achievement.username}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
