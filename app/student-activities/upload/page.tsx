import prisma from "@/lib/prisma";
import Link from "next/link";
import UploadForm from "./upload-form";

export default async function UploadActivityPage() {
  const students = await prisma.student.findMany();
  const activities = await prisma.studentActivity.findMany({
    orderBy: {
      date: "desc",
    },
  });

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header with gradient background */}
      <div className="relative bg-gradient-to-r from-purple-600 via-teal-600 to-purple-600 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link 
              href="/" 
              className="group inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-teal-200 hover:text-white hover:bg-white/20 transition-all duration-200 border border-white/20 hover:border-white/40"
            >
              <svg 
                className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              กลับไปหน้าหลัก
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full mb-6 shadow-lg shadow-teal-500/50 transform hover:scale-110 transition-transform">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent mb-3 animate-text">
            อัปโหลดรูปกิจกรรม
          </h1>
          <p className="text-teal-200/80 text-lg">เพิ่มภาพกิจกรรมของนักเรียนเพื่อเก็บเป็นข้อมูล</p>
        </div>

        {/* Upload Form Card */}
        <div className="relative overflow-hidden rounded-3xl mb-8">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-30"></div>
          <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl shadow-2xl border border-purple-500/20 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-teal-600 px-6 md:px-8 py-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <h2 className="text-xl md:text-2xl font-bold text-white">เพิ่มกิจกรรมใหม่</h2>
            </div>
            <div className="p-6 md:p-8">
              <div className="[&_input]:text-black [&_textarea]:text-black [&_select]:text-black [&_input::placeholder]:text-gray-600 [&_textarea::placeholder]:text-gray-600">
              <UploadForm students={students} activities={activities} />
            </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        {activities.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-600 to-purple-600 rounded-3xl blur opacity-30"></div>
            <div className="relative bg-gradient-to-br from-teal-900/40 to-purple-900/40 backdrop-blur-xl shadow-2xl border border-teal-500/20 overflow-hidden">
              <div className="bg-gradient-to-r from-teal-600 to-purple-600 px-6 md:px-8 py-6 flex items-center">
                <svg className="w-6 h-6 mr-3 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-xl md:text-2xl font-bold text-white">กิจกรรมล่าสุด</h2>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid gap-4">
                  {activities.slice(0, 5).map((activity, index) => (
                    <div 
                      key={activity.id} 
                      className="group flex items-center p-4 bg-gradient-to-r from-purple-500/10 to-teal-500/10 hover:from-purple-500/20 hover:to-teal-500/20 rounded-2xl border border-purple-500/20 hover:border-teal-500/40 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1"
                    >
                      <div className={`w-3 h-3 rounded-full mr-4 flex-shrink-0 ${
                        index === 0 ? 'bg-gradient-to-r from-purple-400 to-teal-400 shadow-lg shadow-purple-400/50' : 
                        index === 1 ? 'bg-purple-400 shadow-lg shadow-purple-400/30' : 
                        index === 2 ? 'bg-teal-400 shadow-lg shadow-teal-400/30' : 'bg-gray-400'
                      }`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white group-hover:text-teal-300 transition-colors truncate">{activity.title || 'กิจกรรม'}</p>
                        <p className="text-sm text-teal-300/60">
                          {new Date(activity.date).toLocaleDateString('th-TH', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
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