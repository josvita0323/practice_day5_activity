"use client";
import { useState } from "react";
import { useClassroomStore } from "@/store/classroomStore";

export default function AddStudentForm() {
  const addStudent = useClassroomStore((s) => s.addStudent);
  const selectedClassroomId = useClassroomStore(
    (s) => s.selectedClassroomId
  );

  const [name, setName] = useState("");

  const submit = () => {
    if (name.trim()) {
      addStudent(name, selectedClassroomId);
      setName("");
    }
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Enter student name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && submit()}
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        onClick={submit}
        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
      >
        Add Student
      </button>
    </div>
  );
}
