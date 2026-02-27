import { create } from "zustand";
import { Student, Classroom } from "@/types/index";

interface ClassroomStore {
  students: Student[];
  classrooms: Classroom[];
  selectedClassroomId: string;

  // Actions
  addStudent: (name: string, classroomId: string) => void;
  removeStudent: (studentId: string) => void;
  moveStudent: (studentId: string, newClassroomId: string) => void;
  selectClassroom: (classroomId: string) => void;

  // Selectors - derived state
  getStudentsByClassroom: (classroomId: string) => Student[];
  getTotalStudentsInClassroom: (classroomId: string) => number;
  getTotalStudents: () => number;
}

export const useClassroomStore = create<ClassroomStore>((set, get) => ({
  students: [
    { id: "s1", name: "Alice Johnson", classroomId: "c1" },
    { id: "s2", name: "Bob Smith", classroomId: "c1" },
    { id: "s3", name: "Charlie Brown", classroomId: "c2" },
    { id: "s4", name: "Diana Prince", classroomId: "c2" },
  ],
  classrooms: [
    { id: "c1", name: "Grade 1A" },
    { id: "c2", name: "Grade 1B" },
    { id: "c3", name: "Grade 2A" },
  ],
  selectedClassroomId: "c1",

  addStudent: (name, classroomId) =>
    set((state) => ({
      students: [
        ...state.students,
        {
          id: `s${Date.now()}`,
          name,
          classroomId,
        },
      ],
    })),

  removeStudent: (studentId) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== studentId),
    })),

  moveStudent: (studentId, newClassroomId) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId ? { ...s, classroomId: newClassroomId } : s
      ),
    })),

  selectClassroom: (classroomId) =>
    set({ selectedClassroomId: classroomId }),

  getStudentsByClassroom: (classroomId) => {
    const state = get();
    return state.students.filter((s) => s.classroomId === classroomId);
  },

  getTotalStudentsInClassroom: (classroomId) => {
    const state = get();
    return state.students.filter((s) => s.classroomId === classroomId).length;
  },

  getTotalStudents: () => {
    const state = get();
    return state.students.length;
  },
}));
