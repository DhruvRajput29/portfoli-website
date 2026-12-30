import { DEFAULT_PORTFOLIO_DATA } from "../data/defaultPortfolioData";

const LOCAL_STORAGE_KEY = "portfolio_admin_data_v1";
const ADMIN_TOKEN_KEY = "portfolio_admin_token_v1";

// Trim trailing slash if present
const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

export function isRemoteBackendEnabled() {
  return Boolean(API_BASE_URL);
}

export function getStoredToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function mergeWithDefaults(partial) {
  if (!partial || typeof partial !== "object") {
    return DEFAULT_PORTFOLIO_DATA;
  }

  return {
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : DEFAULT_PORTFOLIO_DATA.projects,
    upcomingProjects: Array.isArray(partial.upcomingProjects)
      ? partial.upcomingProjects
      : DEFAULT_PORTFOLIO_DATA.upcomingProjects,
    skills: Array.isArray(partial.skills)
      ? partial.skills
      : DEFAULT_PORTFOLIO_DATA.skills,
    about: {
      ...DEFAULT_PORTFOLIO_DATA.about,
      ...(partial.about || {}),
    },
    resume: {
      ...DEFAULT_PORTFOLIO_DATA.resume,
      ...(partial.resume || {}),
    },
    contact: {
      ...DEFAULT_PORTFOLIO_DATA.contact,
      ...(partial.contact || {}),
      items: Array.isArray(partial.contact?.items)
        ? partial.contact.items
        : DEFAULT_PORTFOLIO_DATA.contact.items,
    },
  };
}

export async function fetchPortfolioData() {
  if (isRemoteBackendEnabled()) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/portfolio`, {
        method: "GET",
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        const json = await response.json();
        return {
          data: mergeWithDefaults(json),
          source: "remote",
        };
      }
    } catch (error) {
      console.warn("Failed to fetch remote portfolio data, using fallback:", error);
    }
  }

  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      return {
        data: mergeWithDefaults(JSON.parse(saved)),
        source: "local",
      };
    }
  } catch (error) {
    console.warn("Failed to read local portfolio data:", error);
  }

  return {
    data: DEFAULT_PORTFOLIO_DATA,
    source: isRemoteBackendEnabled() ? "fallback" : "local",
  };
}

export async function verifyAdminPin(pin) {
  if (isRemoteBackendEnabled()) {
    const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.token) {
      throw new Error(result.error || "Invalid admin password or PIN.");
    }

    setStoredToken(result.token);
    return { token: result.token, mode: "remote" };
  }

  // Local / preview mode fallback (only when VITE_ADMIN_PIN is configured or in dev mode)
  const localPin =
    import.meta.env.VITE_ADMIN_PIN || (import.meta.env.DEV ? "1234" : "");
  if (!localPin) {
    throw new Error(
      "Admin authentication is not configured. Deploy the Worker and set VITE_API_URL."
    );
  }
  if (pin !== localPin) {
    throw new Error("Invalid admin password or PIN.");
  }

  const localToken = "local-preview-session";
  setStoredToken(localToken);
  return { token: localToken, mode: "local" };
}

export async function savePortfolioData(data) {
  const normalized = mergeWithDefaults(data);

  if (isRemoteBackendEnabled()) {
    const token = getStoredToken();
    const response = await fetch(`${API_BASE_URL}/api/portfolio`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(normalized),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401) {
        setStoredToken("");
      }
      throw new Error(result.error || "Failed to save portfolio data.");
    }

    return { data: normalized, source: "remote" };
  }

  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
  return { data: normalized, source: "local" };
}

export async function resetPortfolioToDefaults() {
  if (isRemoteBackendEnabled()) {
    return savePortfolioData(DEFAULT_PORTFOLIO_DATA);
  }
  localStorage.removeItem(LOCAL_STORAGE_KEY);
  return { data: DEFAULT_PORTFOLIO_DATA, source: "local" };
}
