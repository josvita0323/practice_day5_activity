"use client";
import { useClassroomStore } from "@/store/classroomStore";

export default function StudentList() {
  const students = useClassroomStore((s) => s.students);
  const classrooms = useClassroomStore((s) => s.classrooms);
  const selectedClassroomId = useClassroomStore(
    (s) => s.selectedClassroomId
  );
  const removeStudent = useClassroomStore((s) => s.removeStudent);
  const moveStudent = useClassroomStore((s) => s.moveStudent);
  const getStudentsByClassroom = useClassroomStore(
    (s) => s.getStudentsByClassroom
  );

  const classroomStudents = getStudentsByClassroom(selectedClassroomId);

  const handleMove = (studentId: string, toId: string) => {
    if (toId !== selectedClassroomId) moveStudent(studentId, toId);
  };

  if (classroomStudents.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        No students in this classroom yet
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {classroomStudents.map((student) => (
        <div
          key={student.id}
          className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border border-gray-200"
        >
          <span className="font-medium text-gray-800">{student.name}</span>
          <div className="flex gap-2">
            <select
              onChange={(e) => handleMove(student.id, e.target.value)}
              defaultValue=""
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Move to...</option>
              {classrooms
                .filter((c) => c.id !== selectedClassroomId)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
            <button
              onClick={() => removeStudent(student.id)}
              className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
