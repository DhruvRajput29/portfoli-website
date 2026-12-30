const UpcomingCard = ({ project }) => {
  return (
    <div
      className="
        flex flex-col h-full
        bg-(--bg-card)
        border border-(--border)
        rounded-2xl
        overflow-hidden
        transition-all duration-300
        hover:-translate-y-1.5
        hover:border-(--primary)
        hover:shadow-2xl
      "
    >
      {/* Image */}
      <div className="w-full aspect-video overflow-hidden bg-(--bg-secondary) border-b border-(--border)">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-(--text-muted) text-sm">
            Coming Soon
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">

        {/* Title */}
        <h2 className="text-xl font-bold text-(--text-primary)">
          {project.title}
        </h2>

        {/* Description */}
        <p className="mt-2.5 text-sm text-(--text-secondary) leading-6 flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {(project.technologies || []).map((technology) => (
            <span
              key={technology}
              className="
                px-2.5 py-0.5
                rounded-lg
                bg-(--bg-secondary)
                border border-(--border)
                text-xs
                text-(--text-secondary)
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Progress Status */}
        <div className="mt-6">
          <span
            className="
              inline-flex
              items-center
              gap-2
              px-4 py-2
              rounded-full
              bg-(--primary)/10
              border border-(--primary)/30
              text-(--primary)
              text-sm
              font-medium
            "
          >
            <span className="w-2 h-2 rounded-full bg-(--primary) animate-pulse"></span>
            {project.status || "In Progress"}
          </span>
        </div>

      </div>
    </div>
  );
};

export default UpcomingCard;