const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

const TOKEN_KEY = "webquest_token";
const USER_KEY = "webquest_user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

export const setStoredUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    const contentType = response.headers.get("content-type");
    let data = null;

    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const errorMessage =
        (data && data.detail) ||
        (typeof data === "string" ? data : `Error ${response.status}: Request failed`);
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    // If 401 unauthorized, clear expired token
    if (err.status === 401) {
      removeToken();
    }
    throw err;
  }
}

export const api = {
  // Authentication
  auth: {
    register: async (userData) => {
      const res = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
      });
      if (res.access_token) {
        setToken(res.access_token);
        setStoredUser(res.user);
      }
      return res;
    },
    login: async (credentials) => {
      const res = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      if (res.access_token) {
        setToken(res.access_token);
        setStoredUser(res.user);
      }
      return res;
    },
    getMe: async () => {
      const user = await request("/auth/me");
      setStoredUser(user);
      return user;
    },
    logout: () => {
      removeToken();
    },
  },

  // Lessons
  lessons: {
    getAll: () => request("/lessons/"),
    getKingdomLessons: (kingdomId) => request(`/lessons/${kingdomId}`),
  },

  // Progress & XP
  progress: {
    complete: (kingdomId, lessonNumber, xpEarned = 100) =>
      request("/progress/complete", {
        method: "POST",
        body: JSON.stringify({
          kingdom_id: kingdomId,
          lesson_number: Number(lessonNumber),
          xp_earned: Number(xpEarned),
          completed: true,
        }),
      }),
    getStats: () => request("/progress/stats"),
  },

  // Achievements
  achievements: {
    getMyAchievements: () => request("/achievements/"),
    getAvailable: () => request("/achievements/available"),
  },

  // Users & Leaderboard
  users: {
    getLeaderboard: (limit = 10) => request(`/users/leaderboard?limit=${limit}`),
    getProfile: () => request("/users/profile"),
  },
};

export default api;
