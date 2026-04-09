"use client";

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ForestState {
  courseName: string;
  instructor: string;
  studentInput: string;
  numGroups: number;
  groups: string[][];
  setCourseName: (name: string) => void;
  setInstructor: (name: string) => void;
  setStudentInput: (input: string) => void;
  setNumGroups: (num: number) => void;
  setGroups: (groups: string[][]) => void;
  resetAll: () => void;
}

export const useForestStore = create<ForestState>()(
  persist(
    (set) => ({
      courseName: '',
      instructor: '',
      studentInput: '',
      numGroups: 2,
      groups: [],

      setCourseName: (courseName) => set({ courseName }),
      setInstructor: (instructor) => set({ instructor }),
      setStudentInput: (studentInput) => set({ studentInput }),
      setNumGroups: (numGroups) => set({ numGroups }),
      setGroups: (groups) => set({ groups }),

      resetAll: () => set({
        courseName: '',
        instructor: '',
        studentInput: '',
        numGroups: 2,
        groups: []
      }),
    }),
    {
      name: 'smart-group-forest-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
