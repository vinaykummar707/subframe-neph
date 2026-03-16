import { type Session, type User } from "@supabase/supabase-js";
import { create } from "zustand";
import { getSupabaseClient } from "@/lib/supabase";
import { getProfileWithRelations } from "@/hooks/useProfilesCrud";
import { onboardingTrackerCrud } from "@/hooks/useOnboardingTrackerCrud";
import type { Profile } from "@/types/Profile";
import type { OnboardingTracker } from "@/types/OnboardingTracker";
import type { UserEnrollment } from "@/types/UserEnrollment";
import { userEnrollmentsCrud } from "@/hooks/useUserEnrollmentsCrud";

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
  profile: Profile | null;
  onboardingTracker: OnboardingTracker | null;
  userEnrollments: UserEnrollment[] | null; // You can replace 'any' with the actual type if available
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

async function fetchUserRelatedData(userId: string) {
  try {
    const [profile, onboardingTracker, userEnrollments] = await Promise.all([
      getProfileWithRelations(userId),
      onboardingTrackerCrud.getOne({
        filters: [{ column: "created_by", value: userId }],
      }),
      userEnrollmentsCrud.list({
        filters: [{ column: "profile_id", value: userId }],
      }),
    ]);

    return { profile, onboardingTracker, userEnrollments };
  } catch (error) {
    console.error("Error fetching user related data:", error);
    return { profile: null, onboardingTracker: null, userEnrollments: null };
  }
}

export const useAuthStore = create<AuthState>((set) => {
  let unsubscribe: (() => void) | null = null;

  return {
    session: null,
    user: null,
    profile: null,
    onboardingTracker: null,
    userEnrollments: null,
    isLoading: false,
    error: null,
    initializeAuth: () => {
      // If already subscribed, return the cleanup function
      if (unsubscribe) {
        return unsubscribe;
      }

      set({ isLoading: true });

      try {
        const supabase = getSupabaseClient();

        void supabase.auth
          .getSession()
          .then(async ({ data, error }) => {
            if (error) {
              set({
                session: null,
                user: null,
                isLoading: false,
                error: error.message,
              });
              return;
            }

            const user = data.session?.user ?? null;
            let profile = null;
            let onboardingTracker = null;
            let userEnrollments = null;

            if (user) {
              const userRelatedData = await fetchUserRelatedData(user.id);
              profile = userRelatedData.profile;
              onboardingTracker = userRelatedData.onboardingTracker;
              userEnrollments = userRelatedData.userEnrollments;
            }

            set({
              session: data.session,
              user,
              profile,
              onboardingTracker,
              isLoading: false,
              userEnrollments,
              error: null,
            });
          })
          .catch((error: unknown) => {
            set({
              session: null,
              user: null,
              profile: null,
              onboardingTracker: null,
              userEnrollments: null,
              isLoading: false,
              error: toErrorMessage(error),
            });
          });

        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, session) => {
          const user = session?.user ?? null;
          let profile = null;
          let onboardingTracker = null;
          let userEnrollments = null;

          if (user) {
            const userRelatedData = await fetchUserRelatedData(user.id);
            profile = userRelatedData.profile;
            onboardingTracker = userRelatedData.onboardingTracker;
            userEnrollments = userRelatedData.userEnrollments;
          }

          set({
            session,
            user,
            profile,
            onboardingTracker,
            userEnrollments,
            isLoading: false,
            error: null,
          });
        });

        unsubscribe = () => {
          subscription.unsubscribe();
        };

        return unsubscribe;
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

        const userRelatedData = await fetchUserRelatedData(user.id);

        set({
          session: data.session,
          user,
          profile: userRelatedData.profile,
          onboardingTracker: userRelatedData.onboardingTracker,
          userEnrollments: userRelatedData.userEnrollments,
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

        const userRelatedData = await fetchUserRelatedData(user.id);

        set({
          session: data.session,
          user,
          profile: userRelatedData.profile,
          onboardingTracker: userRelatedData.onboardingTracker,
          userEnrollments: userRelatedData.userEnrollments,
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

        set({ session: null, user: null, profile: null, onboardingTracker: null, userEnrollments: null, isLoading: false, error: null });
      } catch (error) {
        const message = toErrorMessage(error);
        set({ isLoading: false, error: message });
        throw error;
      }
    },
    clearError: () => set({ error: null }),
  };
});
