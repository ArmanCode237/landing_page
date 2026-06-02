export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-8">
        Sobre mí
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-slate-300 leading-relaxed text-lg">
            Soy un profesional enfocado en desarrollo web,
            infraestructura TI y multimedia. Disfruto crear
            soluciones tecnológicas modernas y eficientes.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            "React",
            "Node.js",
            "JavaScript",
            "Linux",
            "Redes",
            "Multimedia",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-slate-900 p-4 rounded-xl border border-slate-800"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}