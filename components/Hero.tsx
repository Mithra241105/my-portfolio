import { FadeUp } from "@/components/Motion";

<FadeUp>
  <h1 className="text-5xl font-bold">Mithra S</h1>
</FadeUp>
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.35),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(59,130,246,0.25),transparent_60%)]" />

      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Mithra S
        </h1>
        <p className="mt-4 text-xl text-gray-300">
          Full Stack Developer · UI/UX Enthusiast
        </p>
        <p className="mt-6 text-gray-400">
          I build modern, scalable, and visually stunning web applications.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 text-white shadow-lg"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/20 text-white"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
