import { 
  FaCode, FaPalette, FaReact, FaNodeJs, FaJsSquare, FaLinux, FaNetworkWired,
  FaHandshake, FaShieldAlt, FaClock, FaUsers,
  FaFileImage, FaVectorSquare, FaVideo, FaFilm, FaCube 
} from 'react-icons/fa';
import { 
  SiDavinciresolve, 
  SiInkscape, 
  SiBlender, 
  SiTailwindcss 
} from 'react-icons/si';

export default function About() {
  // Datos Estructurados con colores personalizados para los efectos dinámicos
  const softSkills = [
    { name: "Compromiso", icon: <FaHandshake />, color: "hover:shadow-emerald-500/10 hover:border-emerald-500/40 text-emerald-400" },
    { name: "Responsabilidad", icon: <FaShieldAlt />, color: "hover:shadow-emerald-500/10 hover:border-emerald-500/40 text-emerald-400" },
    { name: "Puntualidad", icon: <FaClock />, color: "hover:shadow-emerald-500/10 hover:border-emerald-500/40 text-emerald-400" },
    { name: "Trabajo en equipo", icon: <FaUsers />, color: "hover:shadow-emerald-500/10 hover:border-emerald-500/40 text-emerald-400" },
  ];

  const webSkills = [
    { name: "React", icon: <FaReact />, color: "hover:shadow-sky-500/10 hover:border-sky-500/40 text-sky-400" },
    { name: "Node.js", icon: <FaNodeJs />, color: "hover:shadow-green-500/10 hover:border-green-500/40 text-green-500" },
    { name: "JavaScript", icon: <FaJsSquare />, color: "hover:shadow-yellow-500/10 hover:border-yellow-500/40 text-yellow-400" },
    { name: "Linux", icon: <FaLinux />, color: "hover:shadow-slate-500/10 hover:border-slate-500/40 text-slate-300" },
    { name: "Redes", icon: <FaNetworkWired />, color: "hover:shadow-indigo-500/10 hover:border-indigo-500/40 text-indigo-400" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "hover:shadow-cyan-500/10 hover:border-cyan-500/40 text-cyan-400" },
  ];

  const multimediaSkills = [
    { name: "Photoshop", icon: <FaFileImage />, color: "hover:shadow-blue-500/10 hover:border-blue-500/40 text-blue-500" },
    { name: "Illustrator", icon: <FaVectorSquare />, color: "hover:shadow-amber-500/10 hover:border-amber-500/40 text-amber-500" },
    { name: "Premiere Pro", icon: <FaVideo />, color: "hover:shadow-purple-500/10 hover:border-purple-500/40 text-purple-500" },
    { name: "After Effects", icon: <FaFilm />, color: "hover:shadow-indigo-500/10 hover:border-indigo-500/40 text-indigo-500" },
    { name: "DaVinci Resolve", icon: <SiDavinciresolve />, color: "hover:shadow-red-500/10 hover:border-red-500/40 text-red-500" },
    { name: "Inkscape", icon: <SiInkscape />, color: "hover:shadow-slate-300/10 hover:border-slate-300/40 text-slate-200" },
    { name: "Blender", icon: <SiBlender />, color: "hover:shadow-orange-500/10 hover:border-orange-500/40 text-orange-500" },
  ];

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-32 page-enter text-slate-100 selection:bg-sky-500 selection:text-white">
      
      {/* HEADER DE LA SECCIÓN CON DEGRADADO */}
      <div className="relative mb-20 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent inline-block">
          Sobre mí
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-sky-500 to-purple-500 mt-3 mx-auto md:mx-0 rounded-full"></div>
      </div>

      {/* BLOQUE 1: PERFIL PRINCIPAL */}
      <div className="grid md:grid-cols-12 gap-12 items-center mb-28">
        <div className="md:col-span-7 space-y-6">
          <p className="text-slate-300 leading-relaxed text-lg md:text-xl font-light">
            Soy <span className="font-semibold text-white border-b-2 border-sky-500/30 pb-0.5">Ingeniero Multimedia</span>. Actualmente he culminado mis estudios y me encuentro a la espera de recibir mis documentos oficiales.
          </p>
          <p className="text-slate-400 leading-relaxed text-base md:text-lg">
            Cuento con sólida experiencia técnica e intuitiva en el <span className="text-sky-400 font-medium">Desarrollo Web Fullstack</span> y el <span className="text-purple-400 font-medium">Diseño Multimedia</span> (modelado 3D, edición de fotografía, vídeo y audio), logrando fusionar el código con la creatividad visual.
          </p>
        </div>

        {/* Tarjetas de Habilidades Blandas */}
        <div className="md:col-span-5 grid grid-cols-2 gap-4">
          {softSkills.map((skill) => (
            <div
              key={skill.name}
              className={`flex flex-col justify-between p-5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${skill.color}`}
            >
              <span className="text-2xl mb-4 opacity-90">{skill.icon}</span>
              <span className="font-medium text-slate-200 tracking-wide text-sm sm:text-base">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECCIONES TÉCNICAS: CONTENEDOR GRID */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        
        {/* ENFOQUE: DESARROLLO WEB */}
        <div className="bg-gradient-to-b from-slate-900/60 to-transparent p-8 rounded-3xl border border-slate-800/50 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-sky-500/10 rounded-2xl border border-sky-500/20 text-sky-400">
                <FaCode className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white">Desarrollo Web</h3>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm sm:text-base">
              Cuento con 3 años de experiencia fullstack. En el área <span className="text-sky-400">Frontend</span> construyo interfaces fluidas con EJS, React (Vite) y Next.js. En el <span className="text-sky-400">Backend</span> gestiono lógica y datos mediante Node.js, Sequelize y MySQL.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {webSkills.map((skill) => (
              <div
                key={skill.name}
                className={`flex items-center gap-2.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${skill.color}`}
              >
                <span className="text-xl shrink-0">{skill.icon}</span>
                <span className="text-xs font-medium text-slate-300 truncate">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ENFOQUE: MULTIMEDIA */}
        <div className="bg-gradient-to-b from-slate-900/60 to-transparent p-8 rounded-3xl border border-slate-800/50 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400">
                <FaPalette className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white">Diseño Multimedia</h3>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm sm:text-base">
              Con más de 6 años de experiencia, domino el ecosistema de producción audiovisual y modelado 3D. He liderado proyectos personales y comerciales de alto impacto, incluyendo la postproducción completa y grabación de cursos interactivos.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {multimediaSkills.map((skill) => (
              <div
                key={skill.name}
                className={`flex items-center gap-2.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${skill.color}`}
              >
                <span className="text-xl shrink-0">{skill.icon}</span>
                <span className="text-xs font-medium text-slate-300 truncate">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}