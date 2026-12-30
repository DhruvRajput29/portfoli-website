import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { SKILL_ICON_OPTIONS, renderSkillIcon } from "../../utils/skillIcons";

const SkillsTab = ({ skills, onUpdateSkills, notify }) => {
  const [name, setName] = useState("");
  const [iconKey, setIconKey] = useState("react");
  const [saving, setSaving] = useState(false);

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      const next = [
        ...skills,
        {
          id: `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
          name: name.trim(),
          iconKey,
        },
      ];
      await onUpdateSkills(next);
      setName("");
      notify(`Added "${name.trim()}" to Tech Stack!`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    const next = skills.filter((s) => (s.id || s.name) !== (skill.id || skill.name));
    await onUpdateSkills(next);
    notify(`Removed "${skill.name}".`);
  };

  const handleMove = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= skills.length) return;
    const next = [...skills];
    [next[index], next[target]] = [next[target], next[index]];
    await onUpdateSkills(next);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-(--text-primary)">
          Tech Stack / Skills ({skills.length})
        </h2>
        <p className="text-sm text-(--text-secondary) mt-1">
          Add, remove, or reorder skills shown in the Tech Stack section.
        </p>
      </div>

      {/* Add Skill Form */}
      <form
        onSubmit={handleAddSkill}
        className="p-6 rounded-2xl bg-(--bg-card) border border-(--border) flex flex-col md:flex-row items-stretch md:items-end gap-4"
      >
        <div className="flex-1">
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Skill Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TypeScript, Tailwind CSS, Docker"
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          />
        </div>

        <div className="md:w-64">
          <label className="block text-sm font-medium text-(--text-secondary) mb-1.5">
            Icon
          </label>
          <select
            value={iconKey}
            onChange={(e) => setIconKey(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) focus:outline-none focus:border-(--primary)"
          >
            {SKILL_ICON_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-(--bg-secondary) border border-(--border) flex items-center justify-center text-2xl">
            {renderSkillIcon(iconKey)}
          </div>
          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-(--primary) hover:bg-(--primary-hover) disabled:opacity-50 text-white font-semibold cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            Add Skill
          </button>
        </div>
      </form>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill, index) => (
          <div
            key={skill.id || skill.name}
            className="flex items-center justify-between p-4 rounded-2xl bg-(--bg-card) border border-(--border)"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-(--bg-secondary) flex items-center justify-center text-3xl">
                {renderSkillIcon(skill.iconKey)}
              </div>
              <div>
                <p className="font-semibold text-(--text-primary)">{skill.name}</p>
                <p className="text-xs text-(--text-muted)">Icon: {skill.iconKey}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => handleMove(index, -1)}
                aria-label="Move up"
                className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={index === skills.length - 1}
                onClick={() => handleMove(index, 1)}
                aria-label="Move down"
                className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill)}
                aria-label={`Delete ${skill.name}`}
                className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsTab;
