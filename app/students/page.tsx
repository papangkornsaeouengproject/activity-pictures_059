import Link from "next/link";
import prisma from "@/lib/prisma";
import { Student, StudentActivity } from "@prisma/client";

type StudentWithActivities = Student & {
  activities: StudentActivity[];
};

export default async function StudentsPage() {
  const students: StudentWithActivities[] = await prisma.student.findMany({
    include: { activities: true },
  });

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 md:p-8 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Link 
              href="/"
              className="group inline-flex items-center px-4 py-2 text-teal-300 hover:text-teal-100 font-medium transition-colors"
            >
              <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              กลับหน้าหลัก
            </Link>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-purple-500/20 hover:border-teal-500/30 transition-all">
              <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent mb-3 animate-text">
                รายชื่อนิสิต
              </h1>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                <p className="text-lg text-teal-200/80">จำนวนนิสิตทั้งหมด <span className="font-bold text-teal-300">{students.length}</span> คน</p>
              </div>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="max-w-5xl mx-auto">
          {students.length === 0 ? (
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-2xl blur opacity-20"></div>
              <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl rounded-2xl p-12 text-center border border-purple-500/20">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-400/30">
                  <svg className="w-10 h-10 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-teal-200 mb-2">ยังไม่มีข้อมูลนิสิต</h3>
                <p className="text-teal-300/60">เพิ่มข้อมูลนิสิตเพื่อเริ่มต้นการใช้งาน</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {students.map((student, index) => (
                <div key={student.id} className="group">
                  <Link href={`/students/${student.id}/activities`}>
                    <div className="relative overflow-hidden rounded-2xl transition-all duration-300">
                      {/* Glow effect on hover */}
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                      
                      {/* Main card */}
                      <div className="relative bg-gradient-to-br from-purple-900/30 to-teal-900/30 backdrop-blur-xl p-6 border border-purple-500/20 group-hover:border-teal-500/50 transition-all transform group-hover:scale-[1.02] group-hover:-translate-y-1">
                        <div className="flex items-center justify-between gap-6">
                          {/* Left section - Student info */}
                          <div className="flex items-center space-x-4 flex-1 min-w-0">
                            {/* Avatar */}
                            <div className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg bg-gradient-to-br ${
                              index % 2 === 0 
                                ? 'from-purple-500 to-purple-600 shadow-lg shadow-purple-500/50' 
                                : 'from-teal-500 to-teal-600 shadow-lg shadow-teal-500/50'
                            } group-hover:scale-110 transition-transform`}>
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            
                            {/* Info */}
                            <div className="min-w-0">
                              <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-teal-300 transition-colors truncate">
                                {student.name}
                              </h3>
                              <p className="text-sm text-teal-300/60">รหัสนิสิต: {student.id}</p>
                            </div>
                          </div>
                          
                          {/* Right section - Activity count & arrow */}
                          <div className="flex items-center space-x-4 flex-shrink-0">
                            {/* Activity badge */}
                            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm border transition-all ${
                              student.activities.length > 0
                                ? 'bg-gradient-to-r from-teal-500/20 to-teal-600/20 text-teal-200 border-teal-500/40 group-hover:border-teal-400/60'
                                : 'bg-gradient-to-r from-purple-500/10 to-purple-600/10 text-purple-300/60 border-purple-500/20'
                            }`}>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              {student.activities.length}
                            </div>
                            
                            {/* Arrow icon */}
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-teal-500/20 flex items-center justify-center border border-purple-500/30 group-hover:border-teal-500/60 group-hover:from-teal-500/40 group-hover:to-purple-500/40 transition-all">
                              <svg className="w-5 h-5 text-teal-300 group-hover:text-teal-200 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        
                        {/* Bottom gradient bar */}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Student Button */}
        <div className="fixed bottom-8 right-8">
          <button className="group relative w-16 h-16 rounded-full shadow-2xl hover:shadow-teal-500/50 transform hover:scale-110 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-teal-500 rounded-full"></div>
            <div className="absolute inset-1 bg-gradient-to-br from-purple-600 to-teal-600 rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-white group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes text {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-text {
          background-size: 200% auto;
          animation: text 3s linear infinite;
        }
      `}</style>
    </main>
  );
}