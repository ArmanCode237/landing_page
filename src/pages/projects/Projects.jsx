import { Link } from "react-router-dom";

const areas = [
  {
    title: "Desarrollo",
    description: "React, Node.js, APIs, Bases de datos",
    image: "/images/projects/web.jpg",
    path: "/projects/web",
  },
  {
    title: "Modelado 3D",
    description: "Blender, Renderizado y Animación",
    image: "/images/projects/3d.jpg",
    path: "/projects/3d",
  },
  {
    title: "Multimedia",
    description: "Video, Fotografía y VFX",
    image: "/images/projects/multimedia.jpg",
    path: "/projects/multimedia",
  },
];

export default function Projects() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6 page-enter">

      <h1 className="text-5xl font-bold mb-4">
        Áreas de Especialización
      </h1>

      <p className="text-slate-400 mb-12">
        Explora mis proyectos por categoría.
      </p>

      <div className="grid lg:grid-cols-3 gap-8">

        {areas.map((area) => (

          <Link
            key={area.title}
            to={area.path}
            className="group relative overflow-hidden rounded-3xl h-[500px]"
          >

            <img
              src={area.image}
              alt={area.title}
              className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="absolute bottom-0 p-8">

              <h2 className="text-3xl font-bold">
                {area.title}
              </h2>

              <p className="mt-3 text-slate-300">
                {area.description}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}