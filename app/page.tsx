"use client";

import Navbar from "@/components/Navbar";
import ClassroomList from "@/components/ClassroomList";
import AddStudentForm from "@/components/AddStudentForm";
import StudentList from "@/components/StudentList";

export default function Home() {
  // all state handled inside components via store

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8">
      <Navbar />

      <main className="max-w-6xl mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ClassroomList />

          <div className="lg:col-span-2">
            <AddStudentForm />
            <StudentList />
          </div>
        </div>
      </main>
    </div>
  );
}
