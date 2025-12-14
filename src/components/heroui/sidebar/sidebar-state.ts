// create zustand store to manage sidebar state
import { create } from "zustand";

interface SidebarState {
  isOpen: boolean;
  onOpenChange: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (isCollapsed: boolean | ((prev: any) => boolean)) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: false,
  isCollapsed: false,
  onOpenChange: () => set((state) => ({ isOpen: !state.isOpen })),
  setIsCollapsed: (isCollapsed) => set((state) => ({ isCollapsed: typeof isCollapsed === "boolean" ? isCollapsed : isCollapsed(state.isCollapsed) })),
}));
