export default function Projects() {
  const projects = [
    {
      title: "Sistema de Inventario",
      description:
        "Gestión de equipos e inventario TI.",
    },
    {
      title: "Portal de Tickets",
      description:
        "Mesa de ayuda para soporte técnico.",
    },
    {
      title: "Landing Corporativa",
      description:
        "Sitio web para laboratorio.",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto py-28 px-6"
    >
      <h2 className="text-4xl font-bold mb-12">
        Proyectos
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <h3 className="text-xl font-semibold mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}