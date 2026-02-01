const projects = [
  {
    title: "SkillMorph",
    desc: "AI-powered skill assessment platform.",
  },
  {
    title: "Portfolio Generator",
    desc: "Auto-generates portfolios using AI.",
  },
  {
    title: "ChatSpace",
    desc: "Real-time messaging & collaboration app.",
  },
];


export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <h2 className="text-center text-4xl font-bold text-white">
        Projects <span className="text-pink-500">Showcase</span>
      </h2>

      <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map(p => (
          <div
            key={p.title}
            className="relative rounded-2xl p-[1px] bg-gradient-to-r from-pink-500 to-blue-500"
          >
            <div className="rounded-2xl bg-black/80 p-6 h-full
              hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition">
              <h3 className="text-xl text-white font-semibold">
                {p.title}
              </h3>
              <p className="mt-3 text-gray-400">
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
