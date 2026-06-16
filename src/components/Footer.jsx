import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-bold text-cyan-400">
            Armando
          </h3>

          <p className="text-slate-400 text-sm mt-2">
            Desarrollo Web • TI • Multimedia
          </p>
        </div>

        <div className="flex gap-5 text-2xl">
          <a href="www.linkedin.com/in/armando-garcía-299096385">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="mailto:correo@ejemplo.com">
            <FaEnvelope />
          </a>
        </div>

        <div className="text-slate-500 text-sm">
          © {year} Armando
        </div>
      </div>
    </footer>
  );
}