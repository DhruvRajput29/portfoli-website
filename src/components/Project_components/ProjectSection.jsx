import { usePortfolio } from "../../context/usePortfolio";
import ProjectCard from "./ProjectCard";

const ProjectSection = () => {
  const { portfolio } = usePortfolio();
  const liveProjects = portfolio.projects.filter(
    (project) => project.isLive !== false
  );

  return (
    <section
      id="projects"
      className="bg-(--bg-primary) px-6 pb-16 min-h-full"
    >
      <div className="max-w-6xl mx-auto ">

        {liveProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        ) : (
          <div className="min-h-60 flex flex-col items-center justify-center text-center py-16">
            <h2 className="text-2xl font-bold text-(--text-primary)">
              No Live Projects Yet
            </h2>
            <p className="mt-3 text-(--text-secondary)">
              Check back soon for new projects.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectSection;