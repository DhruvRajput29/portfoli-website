import { usePortfolio } from "../../context/usePortfolio";

const About = () => {
<<<<<<< HEAD
  const { portfolio } = usePortfolio();
  const { about } = portfolio;
  const techskills = about.techSkills || [];
  const educationLines = (about.education || "").split("\n");

=======
  const techskills = [
    "React",
    "PHP",
    "JavaScript",
    "MySQL",
    "Git",
    "GitHub"];
>>>>>>> be2eaeff1a0e77b2e68d607efea9571ba5bc6925
  return (
    <section
      id="about"
      className="bg-(--bg-primary) py-10 px-6 md:px-12 lg:px-16 flex justify-center"
    >
      <div className="max-w-5xl w-full m-0 p-0">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-(--text-primary)">
          About Me
        </h2>

        <p className="text-center text-(--text-secondary) text-base mt-3 max-w-2xl mx-auto leading-7">
          {about.intro}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {/* Education */}
          <div className="bg-(--bg-card) border border-(--border) rounded-2xl p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-(--primary) mb-3">
              Education
            </h3>

            <p className="text-sm sm:text-base text-(--text-secondary) leading-6">
              {educationLines.map((line, index) => (
                <span key={index}>
                  {line}
                  {index < educationLines.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>

          {/* Interests */}
          <div className="bg-(--bg-card) border border-(--border) rounded-2xl p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-(--primary) mb-3">
              Technologies
            </h3>

            <div className="flex flex-wrap gap-2">
              {techskills.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full border border-(--border) text-(--text-secondary) hover:bg-(--primary) hover:text-white transition text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div className="bg-(--bg-card) border border-(--border) rounded-2xl p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-(--primary) mb-3">
              Current Goal
            </h3>

            <p className="text-sm sm:text-base text-(--text-secondary) leading-6">
              {about.goal}
            </p>
          </div>

          {/* Location */}
          <div className="bg-(--bg-card) border border-(--border) rounded-2xl p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-(--primary) mb-3">
              Location
            </h3>

            <p className="text-sm sm:text-base text-(--text-secondary) leading-6">
              {about.location}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
