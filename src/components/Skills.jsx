import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaPython,
  FaGitAlt,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { skills } from "../data";

const iconMap = {
  html5: FaHtml5,
  css3: FaCss3Alt,
  js: FaJs,
  react: FaReact,
  java: FaJava,
  python: FaPython,
  git: FaGitAlt,
  nextjs: SiNextdotjs,
  node: FaNodeJs,
  sql: FaDatabase,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto w-[90%] max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-white">Skills</h2>
        <div className="grid grid-cols-2 gap-5 text-center sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon];
            return (
              <div
                key={skill.name}
                className="rounded-xl bg-black/30 p-5 shadow-lg shadow-black/30"
              >
                <Icon className="mx-auto text-4xl text-accent" />
                <p className="mt-2 text-white/90">{skill.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
