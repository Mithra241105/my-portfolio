export default function Education() {
  return (
    <section id="education" className="py-32 text-center">
      <h2 className="text-4xl font-bold text-white">
        Education & <span className="text-pink-500">Qualifications</span>
      </h2>

      <div className="mt-16 flex flex-wrap justify-center gap-8">
        {["MBA", "ME - CS", "BTech - IT"].map(deg => (
          <div
            key={deg}
            className="w-72 p-[1px] rounded-2xl bg-gradient-to-r from-pink-500 to-blue-500"
          >
            <div className="rounded-2xl bg-black p-8 text-white">
              <div className="text-4xl">🎓</div>
              <h3 className="mt-4 font-semibold">{deg}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
