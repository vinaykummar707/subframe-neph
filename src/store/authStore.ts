import { type Session, type User } from "@supabase/supabase-js";
import { create } from "zustand";
import { getSupabaseClient } from "@/lib/supabase";
import { getProfileWithRelations } from "@/hooks/useProfilesCrud";
import { onboardingTrackerCrud } from "@/hooks/useOnboardingTrackerCrud";
import type { Profile } from "@/types/Profile";
import type { OnboardingTracker } from "@/types/OnboardingTracker";
import type { UserEnrollment } from "@/types/UserEnrollment";
import { getUserEnrollmentsWithRelations } from "@/hooks/useUserEnrollmentsCrud";

type LoginCredentials = { email: string; password: string };
type SignUpCredentials = { email: string; password: string };

type AuthState = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  onboardingTracker: OnboardingTracker | null;
  userEnrollment: UserEnrollment | null;
  isLoading: boolean;
  error: string | null;
  initializeAuth: () => () => void;
  signInWithPassword: (credentials: LoginCredentials) => Promise<User>;
  signUpWithPassword: (credentials: SignUpCredentials) => Promise<User>;
  signOut: () => Promise<void>;
  clearError: () => void;
};

function toErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return "Something went wrong while talking to Supabase.";
}

// ✅ Now always sets isLoading: false itself — caller never touches it
async function fetchAndSetUserData(
  user: User | null,
  session: Session | null,
  set: any
) {
  if (!user) {
    set({
      session,
      user: null,
      profile: null,
      onboardingTracker: null,
      userEnrollment: null,
      isLoading: false, // ✅ loading ends here
      error: null,
    });
    return;
  }

  try {
    const [profile, onboardingTracker, userEnrollments] = await Promise.all([
      getProfileWithRelations(user.id),
      onboardingTrackerCrud.getOne({
        filters: [{ column: "created_by", value: user.id }],
      }),
      getUserEnrollmentsWithRelations(user.id),
    ]);

    set({
      session,
      user,
      profile,
      onboardingTracker,
      userEnrollment: userEnrollments[0] ?? null,
      isLoading: false, // ✅ loading ends only after all data is ready
      error: null,
    });
  } catch (error) {
    set({
      session,
      user,
      profile: null,
      onboardingTracker: null,
      userEnrollment: null,
      isLoading: false, // ✅ always clear loading even on error
      error: toErrorMessage(error),
    });
  }
}

export const useAuthStore = create<AuthState>((set) => {
  let unsubscribe: (() => void) | null = null;

  return {
    session: null,
    user: null,
    profile: null,
    onboardingTracker: null,
    userEnrollment: null,
    isLoading: true,
    error: null,
    initializeAuth: () => {
      if (unsubscribe) return unsubscribe;

      // ✅ Set loading true once at the top — never cleared until fetchAndSetUserData finishes
      set({ isLoading: true, error: null });

      const supabase = getSupabaseClient();

      supabase.auth
        .getSession()
        .then(async ({ data, error }) => {
          if (error) {
            set({ session: null, user: null, isLoading: false, error: error.message });
            return;
          }
          // ✅ Don't set isLoading: false here — fetchAndSetUserData owns that
          await fetchAndSetUserData(
            data.session?.user ?? null,
            data.session ?? null,
            set
          );
        })
        .catch((error: unknown) =>
          set({ isLoading: false, error: toErrorMessage(error) })
        );

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, session) => {
        // ✅ Re-enter loading state so the UI waits for fresh user data
        set({ isLoading: true, error: null });
        await fetchAndSetUserData(session?.user ?? null, session ?? null, set);
      });

      unsubscribe = () => subscription.unsubscribe();
      return unsubscribe;
    },

    signInWithPassword: async ({ email, password }) => {
      set({ isLoading: true, error: null });
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const user = data.user ?? data.session?.user ?? null;
        if (!user) throw new Error("Login succeeded but no user details were returned.");
        // ✅ fetchAndSetUserData sets isLoading: false when done
        await fetchAndSetUserData(user, data.session ?? null, set);
        return user;
      } catch (error) {
        set({ isLoading: false, error: toErrorMessage(error) });
        throw error;
      }
    },

    signUpWithPassword: async ({ email, password }) => {
      set({ isLoading: true, error: null });
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        const user = data.user ?? data.session?.user ?? null;
        if (!user) throw new Error("Sign up succeeded but no user details were returned.");
        // ✅ fetchAndSetUserData sets isLoading: false when done
        await fetchAndSetUserData(user, data.session ?? null, set);
        return user;
      } catch (error) {
        set({ isLoading: false, error: toErrorMessage(error) });
        throw error;
      }
    },

    signOut: async () => {
      set({ isLoading: true, error: null });
      try {
        const supabase = getSupabaseClient();
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        set({
          session: null,
          user: null,
          profile: null,
          onboardingTracker: null,
          userEnrollment: null,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        set({ isLoading: false, error: toErrorMessage(error) });
        throw error;
      }
    },

    clearError: () => set({ error: null }),
  };
});
