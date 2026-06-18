import { create } from 'zustand';

export type UIStore = {
  selectedAppId: string | null;
  selectedNodeId: string | null;
  activeInspectorTab: 'Config' | 'Runtime';
  isMobilePanelOpen: boolean;
  activeRailItem: 'Dashboard' | 'Graph' | 'Services' | 'Settings';
  setSelectedAppId: (appId: string | null) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  setActiveInspectorTab: (tab: 'Config' | 'Runtime') => void;
  setMobilePanelOpen: (isOpen: boolean) => void;
  setActiveRailItem: (item: UIStore['activeRailItem']) => void;
  resetSelection: () => void;
};

export const useUIStore = create<UIStore>((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  activeInspectorTab: 'Config',
  isMobilePanelOpen: false,
  activeRailItem: 'Dashboard',
  setSelectedAppId: (selectedAppId) =>
    set((state) => ({
      selectedAppId,
      selectedNodeId: null,
      activeInspectorTab: 'Config',
      activeRailItem: selectedAppId ? 'Graph' : state.activeRailItem
    })),
  setSelectedNodeId: (selectedNodeId) => set(() => ({ selectedNodeId })),
  setActiveInspectorTab: (activeInspectorTab) => set(() => ({ activeInspectorTab })),
  setMobilePanelOpen: (isMobilePanelOpen) => set(() => ({ isMobilePanelOpen })),
  setActiveRailItem: (activeRailItem) => set(() => ({ activeRailItem })),
  resetSelection: () => set(() => ({ selectedNodeId: null, activeInspectorTab: 'Config' }))
}));
