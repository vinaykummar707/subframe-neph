import { type Session, type User } from "@supabase/supabase-js";
import { create } from "zustand";
import { getSupabaseClient } from "@/lib/supabase";

type LoginCredentials = {
  email: string;
  password: string;
};

type SignUpCredentials = {
  email: string;
  password: string;
};

type AuthState = {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  initializeAuth: () => () => void;
  signInWithPassword: (credentials: LoginCredentials) => Promise<User>;
  signUpWithPassword: (credentials: SignUpCredentials) => Promise<User>;
  signOut: () => Promise<void>;
  clearError: () => void;
};

function toErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong while talking to Supabase.";
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isLoading: true,
  error: null,
  initializeAuth: () => {
    set({ isLoading: true });

    try {
      const supabase = getSupabaseClient();

      void supabase.auth
        .getSession()
        .then(({ data, error }) => {
          if (error) {
            set({
              session: null,
              user: null,
              isLoading: false,
              error: error.message,
            });
            return;
          }

          set({
            session: data.session,
            user: data.session?.user ?? null,
            isLoading: false,
            error: null,
          });
        })
        .catch((error: unknown) => {
          set({
            session: null,
            user: null,
            isLoading: false,
            error: toErrorMessage(error),
          });
        });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        set({
          session,
          user: session?.user ?? null,
          isLoading: false,
          error: null,
        });
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch (error) {
      set({
        session: null,
        user: null,
        isLoading: false,
        error: toErrorMessage(error),
      });

      return () => undefined;
    }
  },
  signInWithPassword: async ({ email, password }) => {
    set({ isLoading: true, error: null });

    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      const user = data.user ?? data.session?.user ?? null;

      if (!user) {
        throw new Error("Login succeeded but no user details were returned.");
      }

      set({
        session: data.session,
        user,
        isLoading: false,
        error: null,
      });

      return user;
    } catch (error) {
      const message = toErrorMessage(error);
      set({ isLoading: false, error: message });
      throw error;
    }
  },
  signUpWithPassword: async ({ email, password }) => {
    set({ isLoading: true, error: null });

    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      const user = data.user ?? data.session?.user ?? null;

      if (!user) {
        throw new Error("Sign up succeeded but no user details were returned.");
      }

      set({
        session: data.session,
        user,
        isLoading: false,
        error: null,
      });

      return user;
    } catch (error) {
      const message = toErrorMessage(error);
      set({ isLoading: false, error: message });
      throw error;
    }
  },
  signOut: async () => {
    set({ isLoading: true, error: null });

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      set({ session: null, user: null, isLoading: false, error: null });
    } catch (error) {
      const message = toErrorMessage(error);
      set({ isLoading: false, error: message });
      throw error;
    }
  },
  clearError: () => set({ error: null }),
}));
