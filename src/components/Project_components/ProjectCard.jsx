const ProjectCard = ({ project }) => {
  return (
    <div className="group flex flex-col h-full rounded-2xl overflow-hidden border border-(--border) bg-(--bg-card) transition-all duration-300 hover:-translate-y-1.5 hover:border-(--primary)/60 hover:shadow-2xl">

      {/* Image */}
      <div className="w-full aspect-video overflow-hidden bg-(--bg-secondary) border-b border-(--border)">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-(--text-muted)">
            No Preview Available
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">

        <h3 className="text-xl font-bold text-(--text-primary)">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-(--text-secondary) leading-6 flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {(project.technologies || []).map((technology, index) => (
            <span
              key={index}
              className="px-2.5 py-0.5 rounded-full text-xs bg-(--primary)/10 text-(--primary) border border-(--primary)/20"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Buttons */}
        {(project.github?.enabled || project.demo?.enabled) && (
          <div className="flex gap-3 mt-5 pt-4 border-t border-(--border)/60">

            {/* GitHub Button */}
            {project.github?.enabled && (
              <a
                href={project.github.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm bg-(--primary) text-(--text-primary) font-medium transition-colors duration-300 hover:bg-(--primary-hover)"
              >
                GitHub
              </a>
            )}

            {/* Live Demo Button */}
            {project.demo?.enabled && (
              <a
                href={project.demo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm border border-(--primary) text-(--primary) font-medium transition-colors duration-300 hover:bg-(--primary) hover:text-(--text-primary)"
              >
                Live Demo
              </a>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default ProjectCard;
