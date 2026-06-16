import {
  FaCube,
  FaExternalLinkAlt,
  FaGithub,
} from "react-icons/fa";

const models = [
  {
    id: 1,
    title: "Sci-Fi Helmet",
    image: "/images/3d/model1.jpg",
    software: "Blender",
    description:
      "Modelado hard surface con texturizado PBR.",
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "Interior Moderno",
    image: "/images/3d/model2.jpg",
    software: "Blender",
    description:
      "Render arquitectónico con iluminación realista.",
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "Vehicle Concept",
    image: "/images/3d/model3.jpg",
    software: "Blender",
    description:
      "Concepto de vehículo futurista para videojuego.",
    github: "#",
    demo: "#",
  },
];

export default function Modeling3D() {
  return (
    <div className="min-h-screen bg-slate-950 text-white page-enter">

      {/* Hero */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-cyan-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20">

          <span className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
            Portfolio
          </span>

          <h1 className="text-5xl md:text-7xl font-black mt-5">
            Modelado 3D
          </h1>

          <p className="mt-8 text-slate-400 max-w-3xl text-lg leading-relaxed">
            Colección de proyectos enfocados en modelado,
            renderizado, visualización y diseño 3D.
          </p>

        </div>

      </section>

      {/* Grid */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {models.map((model) => (

            <article
              key={model.id}
              className="group rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-cyan-500 transition"
            >

              <div className="overflow-hidden h-80">

                <img
                  src={model.image}
                  alt={model.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6">

                <div className="flex items-center gap-3">

                  <FaCube className="text-cyan-400" />

                  <span className="text-slate-400">
                    {model.software}
                  </span>

                </div>

                <h2 className="text-2xl font-bold mt-4">
                  {model.title}
                </h2>

                <p className="text-slate-400 mt-3">
                  {model.description}
                </p>

                <div className="flex gap-3 mt-6">

                  <a
                    href={model.github}
                    className="flex items-center gap-2 border border-slate-700 px-4 py-2 rounded-xl hover:border-cyan-500 transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={model.demo}
                    className="flex items-center gap-2 bg-cyan-500 text-black px-4 py-2 rounded-xl hover:bg-cyan-400 transition"
                  >
                    <FaExternalLinkAlt />
                    Ver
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