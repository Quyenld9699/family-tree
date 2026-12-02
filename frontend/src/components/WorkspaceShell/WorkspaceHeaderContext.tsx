'use client';

import { createContext, useContext } from 'react';

export interface WorkspaceHeaderSlots {
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
}

export type SetWorkspaceHeaderSlots = (slots: WorkspaceHeaderSlots | null) => void;

export const WorkspaceHeaderContext = createContext<SetWorkspaceHeaderSlots | null>(null);

export function useWorkspaceHeaderSlots() {
    const setSlots = useContext(WorkspaceHeaderContext);
    if (!setSlots) throw new Error('useWorkspaceHeaderSlots must be used inside WorkspaceShell');
    return setSlots;
}
