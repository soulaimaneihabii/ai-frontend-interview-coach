import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

// Fake user database
const FAKE_USERS: (User & { password: string })[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    avatar: undefined,
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });

        // Simulate network delay
        await new Promise((r) => setTimeout(r, 800));

        const match = FAKE_USERS.find(
          (u) => u.email === email && u.password === password
        );

        if (!match) {
          set({ isLoading: false, error: "Invalid email or password." });
          return;
        }

        const { password: _, ...user } = match;
        set({ user, isAuthenticated: true, isLoading: false, error: null });
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });

        await new Promise((r) => setTimeout(r, 800));

        const exists = FAKE_USERS.find((u) => u.email === email);
        if (exists) {
          set({ isLoading: false, error: "Email already in use." });
          return;
        }

        const newUser: User = {
          id: String(FAKE_USERS.length + 1),
          name,
          email,
        };

        // Push into fake DB so login works after register
        FAKE_USERS.push({ ...newUser, password });

        set({ user: newUser, isAuthenticated: true, isLoading: false, error: null });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "auth-storage", // persists to localStorage
      partialState: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);