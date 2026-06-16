import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-4xl mx-auto py-28 px-6 page-enter"
    >
      <h2 className="text-4xl font-bold mb-12">
        Contacto
      </h2>

      <form className="space-y-6">
        <input
          type="text"
          placeholder="Nombre"
          className="w-full bg-slate-900 p-4 rounded-xl border border-slate-800"
        />

        <input
          type="email"
          placeholder="Correo"
          className="w-full bg-slate-900 p-4 rounded-xl border border-slate-800"
        />

        <textarea
          rows="5"
          placeholder="Mensaje"
          className="w-full bg-slate-900 p-4 rounded-xl border border-slate-800"
        />

        <button
          className="bg-cyan-500 text-black px-8 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
        >
          Enviar
        </button>
      </form>

      <div className="flex gap-8 text-3xl mt-12">
        <a href="#">
          <FaGithub />
        </a>

        <a href="#">
          <FaLinkedin />
        </a>

        <a href="mailto:correo@ejemplo.com">
          <FaEnvelope />
        </a>
      </div>
    </section>
  );
}