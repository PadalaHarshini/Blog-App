import { create } from "zustand";
import axios from "axios";

const STORAGE_KEY = "blog-auth-user";

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const persistUser = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

export const userAuth = create((set, get) => ({
  currentuser: readStoredUser(),
  loading: false,
  isAuthenticated: Boolean(readStoredUser()),
  error: null,

  login: async (userCredWithRole) => {
    try {
      set({ loading: true, error: null });
      const { role, ...userCredObj } = userCredWithRole;
      const res = await axios.post(
        "http://localhost:4000/common-api/login",
        userCredObj,
        { withCredentials: true }
      );

      const user = res.data.payload;
      // Optional role check based on selected role in UI.
      if (role && user.role !== role) {
        set({
          loading: false,
          error: "Selected role does not match this account.",
          currentuser: null,
          isAuthenticated: false,
        });
        persistUser(null);
        return;
      }

      persistUser(user);
      set({
        loading: false,
        error: null,
        isAuthenticated: true,
        currentuser: user,
      });
    } catch (err) {
      set({
        loading: false,
        error: err?.response?.data?.error || err.message,
        currentuser: null,
        isAuthenticated: false,
      });
      persistUser(null);
    }
  },

  checkAuth: async () => {
    // Use persisted user immediately for refresh UX, then verify with cookie.
    const cachedUser = readStoredUser();
    if (cachedUser && !get().isAuthenticated) {
      set({ currentuser: cachedUser, isAuthenticated: true });
    }

    try {
      const res = await axios.get("http://localhost:4000/common-api/auth-status", {
        withCredentials: true,
      });
      const user = res.data.payload;
      persistUser(user);
      set({ currentuser: user, isAuthenticated: true, error: null });
    } catch {
      persistUser(null);
      set({ currentuser: null, isAuthenticated: false });
    }
  },

  logout: async () => {
    try {
      set({ loading: true, error: null });
      await axios.get("http://localhost:4000/common-api/logout", {
        withCredentials: true,
      });
    } catch {
      // Ignore backend logout failure and still clear local session.
    } finally {
      persistUser(null);
      set({
        loading: false,
        error: null,
        currentuser: null,
        isAuthenticated: false,
      });
    }
  },
}));
