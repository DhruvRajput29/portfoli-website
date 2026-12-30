<<<<<<< HEAD
import { usePortfolio } from "../../context/usePortfolio";
import { renderSkillIcon } from "../../utils/skillIcons";

const Skills = () => {
  const { portfolio } = usePortfolio();
  const skills = portfolio.skills;
=======
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPhp,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMysql } from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500" aria-hidden="true" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" aria-hidden="true" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" aria-hidden="true" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" aria-hidden="true" /> },
    { name: "PHP", icon: <FaPhp className="text-indigo-400" aria-hidden="true" /> },
    { name: "MySQL", icon: <SiMysql className="text-sky-500" aria-hidden="true" /> },
    { name: "Git", icon: <FaGitAlt className="text-red-500" aria-hidden="true" /> },
    { name: "GitHub", icon: <FaGithub className="text-gray-200" aria-hidden="true" /> },
  ];
>>>>>>> be2eaeff1a0e77b2e68d607efea9571ba5bc6925

  return (
    <section
      id="skills"
      className="bg-(--bg-primary) py-10 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-(--text-primary)">
          Tech Stack
        </h2>

        <p className="text-center text-sm sm:text-base text-(--text-secondary) mt-3 mb-10 max-w-2xl mx-auto">
          Technologies I use to build responsive, scalable and modern web
          applications.
        </p>

        {/* Skills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">

          {skills.map((skill) => (
            <div
              key={skill.id || skill.name}
              className="group bg-(--bg-card) border border-(--border) rounded-2xl p-5 flex flex-col items-center justify-center hover:-translate-y-1.5 hover:border-(--primary) hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {renderSkillIcon(skill.iconKey)}
              </div>

              <h3 className="text-base font-semibold text-(--text-primary) group-hover:text-(--primary) transition-colors">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;
