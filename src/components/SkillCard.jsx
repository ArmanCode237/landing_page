import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaLinux,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
} from "react-icons/si";


export default function SkillCard() {
  const skills = [
    { name: "React", icon: <FaReact size={50} /> },
    { name: "Node.js", icon: <FaNodeJs size={50} /> },
    { name: "JavaScript", icon: <SiJavascript size={50} /> },
    { name: "MySQL", icon: <SiMysql size={50} /> },
    { name: "Git", icon: <FaGitAlt size={50} /> },
    { name: "Linux", icon: <FaLinux size={50} /> },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">
          Habilidades
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-950 rounded-2xl p-8 flex flex-col items-center gap-4 border border-slate-800 hover:border-cyan-500 transition"
            >
              {skill.icon}
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
