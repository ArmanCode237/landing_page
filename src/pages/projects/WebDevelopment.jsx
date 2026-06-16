import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
} from "react-icons/si";

const projects = [
  {
    id: 1,
    title: "Sistema de Inventario",
    description:
      "Sistema para administración de equipos, usuarios y activos tecnológicos.",

    image: "/images/projects/inventory.jpg",

    tags: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
    ],

    github: "#",

    demo: "#",
  },

  {
    id: 2,
    title: "Mesa de Ayuda",

    description:
      "Sistema para gestión de tickets y soporte técnico.",

    image: "/images/projects/helpdesk.jpg",

    tags: [
      "React",
      "Node.js",
      "MySQL",
    ],

    github: "#",

    demo: "#",
  },

  {
    id: 3,
    title: "Landing Corporativa",

    description:
      "Landing moderna enfocada en identidad empresarial y SEO.",

    image: "/images/projects/landing.jpg",

    tags: [
      "React",
      "Tailwind",
    ],

    github: "#",

    demo: "#",
  },
];

export default function WebDevelopment() {
  return (
    <div className="min-h-screen bg-slate-950 text-white page-enter">

      {/* HERO */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-transparent blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20">

          <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
            Portfolio
          </span>

          <h1 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
            Desarrollo Web
          </h1>

          <p className="mt-8 max-w-3xl text-slate-400 text-lg leading-relaxed">
            Una colección de proyectos desarrollados con
            tecnologías modernas, enfocados en rendimiento,
            experiencia de usuario y soluciones reales.
          </p>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">

              <h2 className="text-4xl font-bold text-cyan-400">
                15+
              </h2>

              <p className="text-slate-400 mt-2">
                Proyectos
              </p>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">

              <FaReact
                className="text-cyan-400"
                size={34}
              />

              <p className="mt-4">
                React
              </p>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">

              <FaNodeJs
                className="text-green-500"
                size={34}
              />

              <p className="mt-4">
                Node.js
              </p>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">

              <SiJavascript
                className="text-yellow-400"
                size={34}
              />

              <p className="mt-4">
                JavaScript
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FILTROS */}

      <section className="max-w-7xl mx-auto px-6 mb-14">

        <div className="flex flex-wrap gap-4">

          {[
            "Todos",
            "React",
            "Node.js",
            "Express",
            "MySQL",
            "Tailwind",
          ].map((item) => (
            <button
              key={item}
              className="rounded-full border border-slate-700 px-5 py-2 hover:bg-cyan-500 hover:text-black transition"
            >
              {item}
            </button>
          ))}

        </div>

      </section>

      {/* GRID */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid lg:grid-cols-2 gap-8">

          {projects.map((project) => (

            <article
              key={project.id}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 hover:border-cyan-500 transition duration-500"
            >

              {/* Imagen */}

              <div className="overflow-hidden h-72">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* Contenido */}

              <div className="p-8">

                <h2 className="text-3xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 text-slate-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tecnologías */}

                <div className="flex flex-wrap gap-3 mt-6">

                  {project.tags.map((tag) => (

                    <span
                      key={tag}
                      className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 text-sm text-cyan-300"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

                {/* Botones */}

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 hover:border-cyan-500 transition"
                  >
                    <FaGithub />

                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-black font-semibold hover:bg-cyan-400 transition"
                  >
                    <FaExternalLinkAlt />

                    Demo
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

    </div>
  );
}