export default function Experience() {
  return (
    <section className="py-32 px-6">
      <h2 className="text-center text-4xl font-bold text-white">
        Professional <span className="text-pink-500">Experience</span>
      </h2>

      <div className="mt-16 max-w-4xl mx-auto space-y-6">
        {["Visiting Professor", "Software Engineer"].map(role => (
          <div
            key={role}
            className="p-[1px] rounded-2xl bg-gradient-to-r from-pink-500 to-blue-500"
          >
            <div className="rounded-2xl bg-black p-6 text-white">
              <h3 className="font-semibold">{role}</h3>
              <p className="text-gray-400 mt-2">
                Delivered impactful technical solutions.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
