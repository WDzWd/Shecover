import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, AssessmentIssue } from './analysis/types';

export interface AnalysisReport {
    id: string;
    date: string;
    mode: string;
    issues: AssessmentIssue[];
    videoUrl?: string; // Optional: maybe store a reference or thumb? skipping for now to keep local storage small
}

interface AppState {
    userProfile: UserProfile | null;
    reports: AnalysisReport[];
    setUserProfile: (profile: UserProfile) => void;
    addReport: (report: AnalysisReport) => void;
    clearUserProfile: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            userProfile: null,
            reports: [],
            setUserProfile: (profile) => set({ userProfile: profile }),
            addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
            clearUserProfile: () => set({ userProfile: null, reports: [] }),
        }),
        {
            name: 'posture-app-storage',
        }
    )
);
