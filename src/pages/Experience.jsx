export default function Experience() {
  const timeline = [
    {
      year: "2026",
      title: "Ingeniería Multimedia",
    },
    {
      year: "2025",
      title: "Desarrollo Web",
    },
    {
      year: "2024",
      title: "Infraestructura TI",
    },
  ];

  return (
    <section
      id="experience"
      className="bg-slate-900 py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">
          Experiencia
        </h2>

        <div className="space-y-8">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="border-l-2 border-cyan-500 pl-6"
            >
              <span className="text-cyan-400">
                {item.year}
              </span>

              <h3 className="text-xl font-semibold mt-2">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}