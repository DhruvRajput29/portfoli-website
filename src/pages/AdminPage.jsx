import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FolderGit2,
  Rocket,
  Cpu,
  User,
  LogOut,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { usePortfolio } from "../context/usePortfolio";
import { getStoredToken, setStoredToken } from "../services/portfolioService";
import AdminLogin from "../components/Admin_components/AdminLogin";
import ProjectsTab from "../components/Admin_components/ProjectsTab";
import UpcomingTab from "../components/Admin_components/UpcomingTab";
import SkillsTab from "../components/Admin_components/SkillsTab";
import ProfileTab from "../components/Admin_components/ProfileTab";

const TABS = [
  { id: "projects", label: "Live Projects", icon: FolderGit2 },
  { id: "upcoming", label: "Upcoming", icon: Rocket },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "profile", label: "About / Resume / Contact", icon: User },
];

const AdminPage = () => {
  const {
    portfolio,
    isRemote,
    updatePortfolio,
    resetPortfolio,
  } = usePortfolio();

  const [authenticated, setAuthenticated] = useState(() => Boolean(getStoredToken()));
  const [activeTab, setActiveTab] = useState("projects");
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  }, []);

  const handleLogout = () => {
    setStoredToken("");
    setAuthenticated(false);
  };

  const handleSafeUpdate = async (nextPortfolio) => {
    try {
      await updatePortfolio(nextPortfolio);
    } catch (err) {
      notify(err.message || "Failed to save changes.", "error");
      if (err.message?.toLowerCase().includes("unauthorized")) {
        handleLogout();
      }
      throw err;
    }
  };

  const handlePromoteToLive = async (upcomingProject) => {
    const promoted = {
      ...upcomingProject,
      id: Date.now(),
      isLive: true,
    };
    delete promoted.status;

    await handleSafeUpdate({
      ...portfolio,
      upcomingProjects: portfolio.upcomingProjects.filter(
        (p) => p.id !== upcomingProject.id
      ),
      projects: [promoted, ...portfolio.projects],
    });
  };

  const handleResetDefaults = async () => {
    if (
      !window.confirm(
        "Reset all portfolio data back to the original code defaults? Any custom edits will be overwritten."
      )
    ) {
      return;
    }
    try {
      await resetPortfolio();
      notify("Portfolio reset to defaults.");
    } catch (err) {
      notify(err.message || "Reset failed.", "error");
    }
  };

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-(--bg-primary) text-(--text-primary)">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-(--bg-primary)/95 backdrop-blur-lg border-b border-(--border)">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl md:text-2xl font-bold text-(--text-primary)">
              Portfolio <span className="text-(--primary)">Admin</span>
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                isRemote
                  ? "bg-green-500/10 text-green-400 border-green-500/30"
                  : "bg-amber-500/10 text-amber-400 border-amber-500/30"
              }`}
            >
              {isRemote ? "Live Backend" : "Local Preview"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/projects"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-(--border) text-sm text-(--text-secondary) hover:text-(--text-primary) hover:border-(--primary) transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Live Site
            </Link>

            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-(--border) text-sm text-(--text-secondary) hover:text-amber-300 hover:border-amber-500/40 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-(--bg-card) border border-(--border) text-sm text-(--text-secondary) hover:text-red-400 hover:border-red-500/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-2 overflow-x-auto pb-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-(--primary) text-white"
                    : "bg-(--bg-card) text-(--text-secondary) hover:text-(--text-primary) border border-(--border)"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isRemote && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm">
            <strong>Local Preview Mode:</strong> Changes are currently saved to this browser&apos;s{" "}
            <code className="px-1.5 py-0.5 rounded bg-black/30">localStorage</code>. To make edits
            live for all visitors worldwide, deploy the{" "}
            <code className="px-1.5 py-0.5 rounded bg-black/30">worker/</code> Cloudflare Worker
            and set <code className="px-1.5 py-0.5 rounded bg-black/30">VITE_API_URL</code>.
          </div>
        )}

        {activeTab === "projects" && (
          <ProjectsTab
            projects={portfolio.projects}
            onUpdateProjects={(nextProjects) =>
              handleSafeUpdate({ ...portfolio, projects: nextProjects })
            }
            notify={notify}
          />
        )}

        {activeTab === "upcoming" && (
          <UpcomingTab
            upcomingProjects={portfolio.upcomingProjects}
            onUpdateUpcoming={(nextUpcoming) =>
              handleSafeUpdate({ ...portfolio, upcomingProjects: nextUpcoming })
            }
            onPromoteToLive={handlePromoteToLive}
            notify={notify}
          />
        )}

        {activeTab === "skills" && (
          <SkillsTab
            skills={portfolio.skills}
            onUpdateSkills={(nextSkills) =>
              handleSafeUpdate({ ...portfolio, skills: nextSkills })
            }
            notify={notify}
          />
        )}

        {activeTab === "profile" && (
          <ProfileTab
            key={JSON.stringify(portfolio.about) + JSON.stringify(portfolio.resume) + JSON.stringify(portfolio.contact)}
            portfolio={portfolio}
            onUpdatePortfolio={handleSafeUpdate}
            notify={notify}
          />
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl border shadow-2xl text-sm font-medium ${
            toast.type === "error"
              ? "bg-red-950/95 border-red-500/50 text-red-200"
              : "bg-(--bg-card) border-green-500/40 text-green-300"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default AdminPage;
