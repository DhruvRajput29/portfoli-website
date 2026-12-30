import { useState } from "react";
import { Plus, Pencil, Trash2, Rocket } from "lucide-react";
import ProjectFormModal from "./ProjectFormModal";

const UpcomingTab = ({
  upcomingProjects,
  onUpdateUpcoming,
  onPromoteToLive,
  notify,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const handleSave = async (saved) => {
    const exists = upcomingProjects.some((p) => p.id === saved.id);
    const next = exists
      ? upcomingProjects.map((p) => (p.id === saved.id ? saved : p))
      : [saved, ...upcomingProjects];

    await onUpdateUpcoming(next);
    notify(exists ? "Upcoming project updated!" : "Upcoming project added!");
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete upcoming project "${project.title}"?`)) {
      return;
    }
    const next = upcomingProjects.filter((p) => p.id !== project.id);
    await onUpdateUpcoming(next);
    notify(`Deleted "${project.title}".`);
  };

  const handleMakeLive = async (project) => {
    if (
      !window.confirm(
        `Make "${project.title}" LIVE? It will move from Upcoming Projects to Live Projects.`
      )
    ) {
      return;
    }
    await onPromoteToLive(project);
    notify(`"${project.title}" is now LIVE on your portfolio!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-(--text-primary)">
            Upcoming Projects ({upcomingProjects.length})
          </h2>
          <p className="text-sm text-(--text-secondary) mt-1">
            Manage works in progress and click &ldquo;Make Live&rdquo; when a project is ready to launch.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProject(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-(--primary) hover:bg-(--primary-hover) text-white font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Add Upcoming Project
        </button>
      </div>

      {upcomingProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-(--border) bg-(--bg-card)/50 p-12 text-center">
          <div className="text-4xl mb-3">🚀</div>
          <h3 className="text-xl font-semibold text-(--text-primary)">
            No Upcoming Projects
          </h3>
          <p className="text-sm text-(--text-secondary) mt-2">
            Add a project you&apos;re working on, then promote it to Live when ready.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-(--border) overflow-hidden bg-(--bg-card) flex flex-col"
            >
              <div className="h-44 bg-(--bg-secondary) flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-(--text-muted) text-sm">Coming Soon</span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-(--text-primary)">
                    {project.title}
                  </h3>
                  <span className="px-2.5 py-1 rounded-full text-xs bg-(--primary)/10 text-(--primary) border border-(--primary)/30">
                    {project.status || "In Progress"}
                  </span>
                </div>

                <p className="mt-2 text-sm text-(--text-secondary) line-clamp-3 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {(project.technologies || []).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-lg text-xs bg-(--bg-secondary) border border-(--border) text-(--text-secondary)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-(--border)">
                  <button
                    type="button"
                    onClick={() => handleMakeLive(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold bg-green-600 hover:bg-green-500 text-white transition-colors cursor-pointer"
                  >
                    <Rocket className="w-4 h-4" />
                    Make Live
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(project);
                      setModalOpen(true);
                    }}
                    aria-label={`Edit ${project.title}`}
                    className="p-2 rounded-xl border border-(--border) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--primary) cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project)}
                    aria-label={`Delete ${project.title}`}
                    className="p-2 rounded-xl border border-(--border) text-red-400 hover:bg-red-500/10 hover:border-red-500/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <ProjectFormModal
          key={editingProject?.id || "new"}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
          initialData={editingProject}
          mode="upcoming"
        />
      )}
    </div>
  );
};

export default UpcomingTab;
