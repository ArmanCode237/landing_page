import {
  FaCamera,
  FaFilm,
  FaPlay,
  FaPhotoVideo,
} from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Fotografía de Paisaje",
    category: "Fotografía",
    image: "/images/multimedia/photo1.jpg",
  },
  {
    id: 2,
    title: "Comercial Corporativo",
    category: "Video",
    image: "/images/multimedia/video1.jpg",
  },
  {
    id: 3,
    title: "Composición VFX",
    category: "VFX",
    image: "/images/multimedia/vfx1.jpg",
  },
  {
    id: 4,
    title: "Edición Cinemática",
    category: "Edición",
    image: "/images/multimedia/edit1.jpg",
  },
];

export default function Multimedia() {
  return (
    <div className="min-h-screen bg-slate-950 text-white page-enter">

      {/* Hero */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-purple-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20">

          <span className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
            Portfolio
          </span>

          <h1 className="text-5xl md:text-7xl font-black mt-5">
            Multimedia
          </h1>

          <p className="mt-8 text-slate-400 max-w-3xl text-lg">
            Fotografía, edición de video, VFX y
            producción audiovisual.
          </p>

        </div>

      </section>

      {/* Categorías */}

      <section className="max-w-7xl mx-auto px-6 mb-12">

        <div className="flex flex-wrap gap-4">

          <div className="border border-slate-700 rounded-full px-5 py-2 flex items-center gap-2">
            <FaCamera />
            Fotografía
          </div>

          <div className="border border-slate-700 rounded-full px-5 py-2 flex items-center gap-2">
            <FaFilm />
            Video
          </div>

          <div className="border border-slate-700 rounded-full px-5 py-2 flex items-center gap-2">
            <FaPlay />
            VFX
          </div>

          <div className="border border-slate-700 rounded-full px-5 py-2 flex items-center gap-2">
            <FaPhotoVideo />
            Edición
          </div>

        </div>

      </section>

      {/* Galería */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {projects.map((item) => (

            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 p-6">

                <span className="text-cyan-400 text-sm uppercase tracking-widest">
                  {item.category}
                </span>

                <h2 className="text-2xl font-bold mt-2">
                  {item.title}
                </h2>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}