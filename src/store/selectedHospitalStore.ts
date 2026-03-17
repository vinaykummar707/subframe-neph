import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Hospital } from "../types/Hospital";

interface SelectedHospitalState {
  selectedHospital: Hospital | null;
  setSelectedHospital: (hospital: Hospital | null) => void;
}

export const useSelectedHospitalStore = create<SelectedHospitalState>()(
  persist(
    (set) => ({
      selectedHospital: null,
      setSelectedHospital: (hospital) => set({ selectedHospital: hospital }),
    }),
    {
      name: "selected-hospital",
    },
  ),
);
