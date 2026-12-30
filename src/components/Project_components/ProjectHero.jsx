const ProjectHero = () => {
  return (
    <section className="bg-(--bg-primary) px-6 py-10 md:py-12">
      <div className="max-w-3xl mx-auto text-center">

        <h1 className="text-3xl md:text-4xl font-bold text-(--text-primary)">
          My Projects
        </h1>

        <p className="mt-3 text-base leading-7 text-(--text-secondary)">
          Here are some of the projects I have built while learning web
          development, Node.js, databases and software engineering.
        </p>

      </div>
    </section>
  );
};

export default ProjectHero;