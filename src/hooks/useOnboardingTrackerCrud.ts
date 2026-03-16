import { createSupabaseCrud, useSupabaseCrud } from "@/hooks/useSupabaseCrud";

export type {
  OnboardingTracker,
  CreateOnboardingTrackerInput,
  UpdateOnboardingTrackerInput,
} from "@/types/OnboardingTracker";

export const onboardingTrackerCrud = createSupabaseCrud("onboarding_tracker");

export function useOnboardingTrackerCrud() {
  return useSupabaseCrud("onboarding_tracker");
}