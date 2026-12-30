import { usePortfolio } from "../../context/usePortfolio";
import UpcomingCard from "./UpcomingCard";

const Upcoming = () => {
  const { portfolio } = usePortfolio();
  const upcomingProjects = portfolio.upcomingProjects;

  return (
    <section className="min-h-screen bg-(--bg-primary) px-6 py-10 md:py-12">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-(--text-primary)">
            Upcoming Projects
          </h1>

          <p className="mt-3 text-base text-(--text-secondary)">
            Projects that I am currently working on.
          </p>
        </div>

        {/* Projects */}
        {upcomingProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProjects.map((project) => (
              <UpcomingCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        ) : (
          /* No Upcoming Projects */
          <div className="min-h-100 flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-6">
              🚀
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-(--text-primary)">
              No Upcoming Projects
            </h2>

            <p className="mt-4 max-w-lg text-(--text-secondary) leading-7">
              I'm currently not working on any new projects.
              Check back later for something new!
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Upcoming;