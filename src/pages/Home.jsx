import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";

export default function Home() {
  return (
    <main>
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* Texto */}
          <div>
            <span className="text-cyan-400 font-semibold tracking-wider uppercase">
              Bienvenido
            </span>

            <h1 className="mt-4 text-5xl md:text-7xl font-extrabold leading-tight">
              Hola, soy{" "}
              <span className="text-cyan-400">
                Armando
              </span>
            </h1>

            <h2 className="mt-4 text-2xl md:text-3xl text-slate-300">
              Desarrollador Web • TI • Multimedia
            </h2>

            <p className="mt-6 text-slate-400 text-lg leading-relaxed">
              Desarrollo soluciones web modernas, infraestructura TI y
              proyectos multimedia. Me enfoco en crear experiencias
              eficientes, escalables y visualmente atractivas.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className="bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl font-semibold transition"
              >
                Ver Proyectos
              </a>

              <a
                href="#contact"
                className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-6 py-3 rounded-xl font-semibold transition"
              >
                Contactarme
              </a>
            </div>

            <div className="flex gap-6 mt-8 text-3xl">
              <a
                href="#"
                className="hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Imagen */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 blur-3xl bg-cyan-500/20 rounded-full"></div>

              <img
                src="https://placehold.co/400x400"
                alt="Perfil"
                className="relative w-72 md:w-96 rounded-full border-4 border-cyan-500 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center pb-10 animate-bounce">
        <FaArrowDown className="text-cyan-400 text-2xl" />
      </div>
    </main>
  );
}