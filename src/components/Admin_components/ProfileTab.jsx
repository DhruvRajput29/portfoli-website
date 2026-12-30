import { useState } from "react";
import { Save, Plus, Trash2 } from "lucide-react";

const ProfileTab = ({ portfolio, onUpdatePortfolio, notify }) => {
  const [about, setAbout] = useState(portfolio.about);
  const [techInput, setTechInput] = useState(
    (portfolio.about?.techSkills || []).join(", ")
  );
  const [resume, setResume] = useState(portfolio.resume);
  const [contact, setContact] = useState(portfolio.contact);
  const [saving, setSaving] = useState(false);

  const handleSaveAll = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const nextAbout = {
        ...about,
        techSkills: techInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      await onUpdatePortfolio({
        ...portfolio,
        about: nextAbout,
        resume,
        contact: {
          ...contact,
          items: contact.items.filter((item) => item.name.trim() && item.link.trim()),
        },
      });
      notify("About, Resume & Contact updated!");
    } finally {
      setSaving(false);
    }
  };

  const handleAddContact = () => {
    setContact((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `contact-${Date.now()}`,
          name: "",
          link: "",
          type: "custom",
        },
      ],
    }));
  };

  const handleUpdateContactItem = (index, field, value) => {
    setContact((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleDeleteContactItem = (index) => {
    setContact((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-(--text-primary)">
            About, Resume &amp; Contact
          </h2>
          <p className="text-sm text-(--text-secondary) mt-1">
            Update your bio, education, resume link, and contact platforms.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-(--primary) hover:bg-(--primary-hover) disabled:opacity-60 text-white font-semibold cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* About Section */}
      <div className="p-6 rounded-2xl bg-(--bg-card) border border-(--border) space-y-5">
        <h3 className="text-xl font-semibold text-(--primary)">About Me</h3>

        <div>
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Intro Paragraph
          </label>
          <textarea
            rows={3}
            value={about.intro}
            onChange={(e) => setAbout({ ...about, intro: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Education (new lines supported)
            </label>
            <textarea
              rows={3}
              value={about.education}
              onChange={(e) => setAbout({ ...about, education: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Current Goal
            </label>
            <textarea
              rows={3}
              value={about.goal}
              onChange={(e) => setAbout({ ...about, goal: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              About Technologies (comma separated)
            </label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
              Location
            </label>
            <input
              type="text"
              value={about.location}
              onChange={(e) => setAbout({ ...about, location: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
            />
          </div>
        </div>
      </div>

      {/* Resume Section */}
      <div className="p-6 rounded-2xl bg-(--bg-card) border border-(--border) space-y-4">
        <h3 className="text-xl font-semibold text-(--primary)">Resume</h3>

        <div>
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Resume PDF URL (leave blank to use default bundled PDF)
          </label>
          <input
            type="text"
            value={resume.url}
            onChange={(e) => setResume({ ...resume, url: e.target.value })}
            placeholder="https://... (optional)"
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Resume Section Description
          </label>
          <textarea
            rows={2}
            value={resume.description}
            onChange={(e) => setResume({ ...resume, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          />
        </div>
      </div>

      {/* Contact Section */}
      <div className="p-6 rounded-2xl bg-(--bg-card) border border-(--border) space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-(--primary)">Contact Links</h3>
          <button
            type="button"
            onClick={handleAddContact}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-(--border) hover:border-(--primary) text-sm text-(--text-primary) cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Contact
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Contact Subtitle
          </label>
          <input
            type="text"
            value={contact.subtitle}
            onChange={(e) => setContact({ ...contact, subtitle: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          />
        </div>

        <div className="space-y-3">
          {contact.items.map((item, index) => (
            <div
              key={item.id || index}
              className="grid sm:grid-cols-[140px_1fr_1fr_auto] gap-3 items-center p-3 rounded-xl bg-(--bg-secondary) border border-(--border)"
            >
              <select
                value={item.type}
                onChange={(e) => handleUpdateContactItem(index, "type", e.target.value)}
                className="px-3 py-2 rounded-lg bg-(--bg-card) border border-(--border) text-sm text-(--text-primary)"
              >
                <option value="email">Email</option>
                <option value="github">GitHub</option>
                <option value="linkedin">LinkedIn</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="custom">Website / Other</option>
              </select>

              <input
                type="text"
                value={item.name}
                onChange={(e) => handleUpdateContactItem(index, "name", e.target.value)}
                placeholder="Display label"
                className="px-3 py-2 rounded-lg bg-(--bg-card) border border-(--border) text-sm text-(--text-primary)"
              />

              <input
                type="text"
                value={item.link}
                onChange={(e) => handleUpdateContactItem(index, "link", e.target.value)}
                placeholder="https://..."
                className="px-3 py-2 rounded-lg bg-(--bg-card) border border-(--border) text-sm text-(--text-primary)"
              />

              <button
                type="button"
                onClick={() => handleDeleteContactItem(index)}
                aria-label="Remove contact"
                className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};

export default ProfileTab;
