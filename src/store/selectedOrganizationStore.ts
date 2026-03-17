import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Organization } from "../types/organization";

interface SelectedOrganizationState {
  selectedOrganization: Organization | null;
  setSelectedOrganization: (org: Organization | null) => void;
}

export const useSelectedOrganizationStore = create<SelectedOrganizationState>()(
  persist(
    (set) => ({
      selectedOrganization: null,
      setSelectedOrganization: (org) => set({ selectedOrganization: org }),
    }),
    {
      name: "selected-organization",
    },
  ),
);
