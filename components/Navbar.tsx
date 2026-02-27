"use client";
import { useClassroomStore } from "@/store/classroomStore";

export default function Navbar() {
  const total = useClassroomStore((s) => s.getTotalStudents());
  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Classroom Manager</h1>
        <span className="text-sm">Total Students: {total}</span>
      </div>
    </nav>
  );
}
