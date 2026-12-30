import { useState } from "react";
import { X, Upload, Link as LinkIcon } from "lucide-react";

const EMPTY_PROJECT = {
  title: "",
  description: "",
  image: "",
  technologies: [],
  github: { enabled: false, link: "" },
  demo: { enabled: false, link: "" },
  isLive: true,
  status: "In Progress",
};

function buildInitialForm(initialData) {
  if (!initialData) return EMPTY_PROJECT;
  return {
    ...EMPTY_PROJECT,
    ...initialData,
    github: { enabled: false, link: "", ...(initialData.github || {}) },
    demo: { enabled: false, link: "", ...(initialData.demo || {}) },
    isLive: initialData.isLive !== undefined ? initialData.isLive : true,
    status: initialData.status || "In Progress",
  };
}

const ProjectFormModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  mode = "project", // "project" | "upcoming"
}) => {
  const [form, setForm] = useState(() => buildInitialForm(initialData));
  const [techInput, setTechInput] = useState(() =>
    (initialData?.technologies || []).join(", ")
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1.5 * 1024 * 1024) {
      setError("Image file is too large (max 1.5 MB). For larger images, paste an image URL instead.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Project title is required.");
      return;
    }
    if (!form.description.trim()) {
      setError("Project description is required.");
      return;
    }

    const technologies = techInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...form,
      id: initialData?.id || Date.now(),
      title: form.title.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      technologies,
      github: {
        enabled: Boolean(form.github.enabled && form.github.link.trim()),
        link: form.github.link.trim(),
      },
      demo: {
        enabled: Boolean(form.demo.enabled && form.demo.link.trim()),
        link: form.demo.link.trim(),
      },
    };

    setSaving(true);
    try {
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl bg-(--bg-card) border border-(--border) rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-(--border) bg-(--bg-secondary)">
          <h2 className="text-xl font-bold text-(--text-primary)">
            {initialData
              ? `Edit ${mode === "upcoming" ? "Upcoming Project" : "Project"}`
              : `Add ${mode === "upcoming" ? "Upcoming Project" : "New Project"}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-card) cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Portfolio Website"
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Description *
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief overview of what this project does..."
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>

          {/* Image URL or Upload */}
          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Thumbnail Image (URL or Upload)
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <LinkIcon className="w-4 h-4 text-(--text-muted) absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://... or /path/to/image.webp"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
                />
              </div>
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) hover:border-(--primary) text-sm text-(--text-secondary) hover:text-(--text-primary) cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                Upload File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
            {form.image && (
              <div className="mt-3 rounded-xl overflow-hidden border border-(--border) h-36 bg-(--bg-secondary)">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Technologies */}
          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Technologies (comma separated)
            </label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="React, Node.js, Tailwind CSS"
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>

          {/* Links */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-(--bg-secondary) border border-(--border) space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-medium text-(--text-primary)">
                  GitHub Button
                </span>
                <input
                  type="checkbox"
                  checked={form.github.enabled}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      github: { ...form.github, enabled: e.target.checked },
                    })
                  }
                  className="accent-(--primary) w-4 h-4"
                />
              </label>
              <input
                type="text"
                value={form.github.link}
                onChange={(e) =>
                  setForm({
                    ...form,
                    github: {
                      ...form.github,
                      link: e.target.value,
                      enabled: e.target.value ? true : form.github.enabled,
                    },
                  })
                }
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 rounded-lg bg-(--bg-card) border border-(--border) text-sm text-(--text-primary) focus:outline-none focus:border-(--primary)"
              />
            </div>

            <div className="p-4 rounded-2xl bg-(--bg-secondary) border border-(--border) space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-medium text-(--text-primary)">
                  Live Demo Button
                </span>
                <input
                  type="checkbox"
                  checked={form.demo.enabled}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      demo: { ...form.demo, enabled: e.target.checked },
                    })
                  }
                  className="accent-(--primary) w-4 h-4"
                />
              </label>
              <input
                type="text"
                value={form.demo.link}
                onChange={(e) =>
                  setForm({
                    ...form,
                    demo: {
                      ...form.demo,
                      link: e.target.value,
                      enabled: e.target.value ? true : form.demo.enabled,
                    },
                  })
                }
                placeholder="https://... or /demo/index.html"
                className="w-full px-3 py-2 rounded-lg bg-(--bg-card) border border-(--border) text-sm text-(--text-primary) focus:outline-none focus:border-(--primary)"
              />
            </div>
          </div>

          {/* Status / Live Toggle */}
          {mode === "project" ? (
            <label className="flex items-center justify-between p-4 rounded-2xl bg-(--bg-secondary) border border-(--border) cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-(--text-primary)">
                  Publish Live on Portfolio
                </p>
                <p className="text-xs text-(--text-muted)">
                  When enabled, this project is visible to everyone on /projects.
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.isLive}
                onChange={(e) => setForm({ ...form, isLive: e.target.checked })}
                className="accent-(--primary) w-5 h-5"
              />
            </label>
          ) : (
            <div>
              <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
                Progress Status Label
              </label>
              <input
                type="text"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                placeholder="In Progress / Planned / Beta Testing"
                className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
              />
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-(--border) text-(--text-secondary) hover:text-(--text-primary) cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-(--primary) hover:bg-(--primary-hover) disabled:opacity-60 text-white font-semibold cursor-pointer"
            >
              {saving ? "Saving..." : "Save & Publish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormModal;
