"use client";
import { useClassroomStore } from "@/store/classroomStore";
import { shallow } from "zustand/shallow";

export default function ClassroomList() {
  const classrooms = useClassroomStore((s) => s.classrooms);
  const selectedClassroomId = useClassroomStore((s) => s.selectedClassroomId);
  const selectClassroom = useClassroomStore((s) => s.selectClassroom);
  const getTotalStudentsInClassroom = useClassroomStore(
    (s) => s.getTotalStudentsInClassroom
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Classrooms
      </h2>
      <div className="space-y-2">
        {classrooms.map((classroom) => (
          <button
            key={classroom.id}
            onClick={() => selectClassroom(classroom.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${
              selectedClassroomId === classroom.id
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{classroom.name}</span>
              <span className="text-sm bg-opacity-20 bg-white px-2 py-1 rounded">
                {getTotalStudentsInClassroom(classroom.id)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
