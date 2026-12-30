import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";
import { verifyAdminPin, isRemoteBackendEnabled } from "../../services/portfolioService";

const AdminLogin = ({ onSuccess }) => {
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isRemote = isRemoteBackendEnabled();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pin.trim()) {
      setError("Please enter your admin password / PIN.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await verifyAdminPin(pin.trim());
      onSuccess();
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-(--bg-primary) text-(--text-primary) flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-(--bg-card) border border-(--border) rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-(--text-secondary) hover:text-(--primary) transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
              isRemote
                ? "bg-green-500/10 text-green-400 border-green-500/30"
                : "bg-amber-500/10 text-amber-400 border-amber-500/30"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {isRemote ? "Live Backend" : "Local Preview"}
          </span>
        </div>

        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-(--primary)/15 border border-(--primary)/30 flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-(--primary)" />
          </div>
          <h1 className="text-3xl font-bold text-(--text-primary)">
            Admin Panel
          </h1>
          <p className="mt-2 text-sm text-(--text-secondary)">
            Sign in to manage projects, upcoming releases, skills, resume, and profile info.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-pin"
              className="block text-sm font-medium text-(--text-secondary) mb-2"
            >
              Admin Password / PIN
            </label>
            <div className="relative">
              <input
                id="admin-pin"
                type={showPin ? "text" : "password"}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter your admin password or PIN"
                autoFocus
                className="w-full px-4 py-3 pr-12 rounded-xl bg-(--bg-secondary) border border-(--border) text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--primary) transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-(--text-muted) hover:text-(--text-primary) p-1 cursor-pointer"
              >
                {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-(--primary) hover:bg-(--primary-hover) disabled:opacity-60 text-white font-semibold transition-colors cursor-pointer"
          >
            {submitting ? "Verifying..." : "Unlock Admin Panel"}
          </button>
        </form>

        {!isRemote && (
          <p className="mt-6 text-xs text-center text-(--text-muted) leading-5">
            Running in local preview mode (default PIN: <code className="text-(--text-secondary)">1234</code>).
            Set <code className="text-(--text-secondary)">VITE_API_URL</code> to connect your Cloudflare Worker backend.
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
