import { useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, ExternalLink, Clock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectFormModal from "./ProjectFormModal";

const ProjectsTab = ({ projects, onUpdateProjects, onMoveToUpcoming, notify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const handleSaveProject = async (saved) => {
    const exists = projects.some((p) => p.id === saved.id);
    const next = exists
      ? projects.map((p) => (p.id === saved.id ? saved : p))
      : [saved, ...projects];

    await onUpdateProjects(next);
    notify(exists ? "Project updated!" : "New project added!");
  };

  const handleToggleLive = async (project) => {
    const nextLive = project.isLive === false;
    const next = projects.map((p) =>
      p.id === project.id ? { ...p, isLive: nextLive } : p
    );
    await onUpdateProjects(next);
    notify(nextLive ? `"${project.title}" is now LIVE!` : `"${project.title}" hidden from live site.`);
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) {
      return;
    }
    const next = projects.filter((p) => p.id !== project.id);
    await onUpdateProjects(next);
    notify(`Deleted "${project.title}".`);
  };

  const handleMoveToUpcoming = async (project) => {
    if (
      !window.confirm(
        `Move "${project.title}" to Upcoming Projects? It will be removed from Live Projects.`
      )
    ) {
      return;
    }
    await onMoveToUpcoming(project);
    notify(`Moved "${project.title}" to Upcoming Projects.`);
  };

  const liveCount = projects.filter((p) => p.isLive !== false).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-(--text-primary)">
            Live Projects ({liveCount} live / {projects.length} total)
          </h2>
          <p className="text-sm text-(--text-secondary) mt-1">
            Add, edit, delete, or toggle whether a project is live on your portfolio.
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
          Add New Project
        </button>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const isLive = project.isLive !== false;
          return (
            <div
              key={project.id}
              className={`rounded-2xl border overflow-hidden bg-(--bg-card) flex flex-col transition-all ${
                isLive ? "border-(--border)" : "border-amber-500/40 opacity-80"
              }`}
            >
              <div className="relative h-44 bg-(--bg-secondary)">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-(--text-muted) text-sm">
                    No Thumbnail
                  </div>
                )}

                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${
                    isLive
                      ? "bg-green-500/20 text-green-300 border-green-500/40"
                      : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  }`}
                >
                  {isLive ? "LIVE" : "HIDDEN"}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-(--text-primary)">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-(--text-secondary) line-clamp-3 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {(project.technologies || []).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full text-xs bg-(--primary)/10 text-(--primary) border border-(--primary)/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-4 text-xs text-(--text-muted)">
                  {project.github?.enabled && (
                    <span className="inline-flex items-center gap-1">
                      <FaGithub className="w-3.5 h-3.5" /> GitHub
                    </span>
                  )}
                  {project.demo?.enabled && (
                    <span className="inline-flex items-center gap-1">
                      <ExternalLink className="w-3.5 h-3.5" /> Demo
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-(--border)">
                  <button
                    type="button"
                    onClick={() => handleToggleLive(project)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                      isLive
                        ? "border-amber-500/40 text-amber-300 hover:bg-amber-500/10"
                        : "border-green-500/40 text-green-300 hover:bg-green-500/10"
                    }`}
                  >
                    {isLive ? (
                      <>
                        <EyeOff className="w-4 h-4" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" /> Go Live
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMoveToUpcoming(project)}
                    title="Move to Upcoming Projects"
                    aria-label={`Move ${project.title} to Upcoming`}
                    className="p-2 rounded-xl border border-(--border) text-(--text-secondary) hover:text-amber-300 hover:border-amber-500/40 cursor-pointer"
                  >
                    <Clock className="w-4 h-4" />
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
          );
        })}
      </div>

      {modalOpen && (
        <ProjectFormModal
          key={editingProject?.id || "new"}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveProject}
          initialData={editingProject}
          mode="project"
        />
      )}
    </div>
  );
};

export default ProjectsTab;
