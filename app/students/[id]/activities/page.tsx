import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudentActivity, StudentActivityPhoto } from "@prisma/client";

type ActivityWithPhotos = StudentActivity & {
  photos: StudentActivityPhoto[];
};

export default async function StudentActivitiesListPage({
  params,
}: {
  params: { id: string };
}) {
  const studentId = params.id;

  const [student, activities] = await Promise.all([
    prisma.student.findUnique({
      where: { id: studentId },
    }),
    prisma.studentActivity.findMany({
      where: { studentId },
      include: { photos: true },
      orderBy: { date: "desc" },
    }) as Promise<ActivityWithPhotos[]>,
  ]);

  if (!student) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            href="/students"
            className="group inline-flex items-center px-4 py-2 text-teal-300 hover:text-teal-100 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            กลับไปหน้ารายชื่อนิสิต
          </Link>
        </div>

        {/* Header */}
        <div className="relative mb-8 overflow-hidden rounded-3xl">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-30"></div>
          <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl p-8 shadow-2xl border border-purple-500/20">
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-purple-500/50">
                {student.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent animate-text">
                  กิจกรรมของ {student.name}
                </h1>
                <p className="text-teal-300/80 text-lg">รหัสนิสิต: <span className="font-semibold text-teal-200">{studentId}</span></p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-sm px-5 py-3 rounded-full border border-purple-500/40">
                <span className="text-purple-200 font-semibold">กิจกรรมทั้งหมด: <span className="text-teal-300">{activities.length}</span></span>
              </div>
              <div className="bg-gradient-to-r from-teal-500/20 to-teal-600/20 backdrop-blur-sm px-5 py-3 rounded-full border border-teal-500/40">
                <span className="text-teal-200 font-semibold">
                  รูปภาพ: <span className="text-purple-300">{activities.reduce((sum, act) => sum + act.photos.length, 0)}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Activities List */}
        {activities.length === 0 ? (
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-2xl blur opacity-20"></div>
            <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl rounded-2xl p-12 text-center border border-purple-500/20">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-teal-400/30">
                <svg className="w-10 h-10 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-teal-200 mb-3">ยังไม่มีกิจกรรม</h3>
              <p className="text-teal-300/60 mb-8">เริ่มต้นการบันทึกกิจกรรมของนิสิตคนนี้</p>
              <Link
                href={`/students/${studentId}/activities/upload`}
                className="group inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white font-semibold rounded-xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal-500/50"
              >
                <svg className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                เพิ่มกิจกรรมแรก
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.id} className="group">
                <div className="relative overflow-hidden rounded-2xl transition-all duration-300">
                  {/* Glow effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                  
                  {/* Main card */}
                  <div className="relative bg-gradient-to-br from-purple-900/30 to-teal-900/30 backdrop-blur-xl p-8 border border-purple-500/20 group-hover:border-teal-500/50 transition-all transform group-hover:scale-[1.01] group-hover:-translate-y-1">
                    {/* Activity Header */}
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-4">
                          <div
                            className={`w-4 h-4 rounded-full ${
                              index % 3 === 0 ? "bg-purple-400" : index % 3 === 1 ? "bg-teal-400" : "bg-pink-400"
                            }`}
                          ></div>
                          <h2 className="text-3xl font-bold text-white group-hover:text-teal-300 transition-colors">
                            {activity.title}
                          </h2>
                        </div>

                        <p className="text-teal-200/80 text-lg mb-5 leading-relaxed">
                          {activity.detail || "ไม่มีรายละเอียด"}
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                          <div className="flex items-center text-teal-300/80">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {new Date(activity.date).toLocaleDateString("th-TH", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>

                          <div className="flex items-center text-teal-300/80">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {activity.photos.length} รูปภาพ
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/students/${studentId}/activities/${activity.id}`}
                        className="lg:ml-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white font-semibold rounded-xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal-500/50 whitespace-nowrap flex-shrink-0"
                      >
                        ดูรายละเอียด
                      </Link>
                    </div>

                    {/* Photo Gallery */}
                    {activity.photos.length > 0 && (
                      <div className="border-t border-purple-500/20 pt-8">
                        <h3 className="text-lg font-semibold text-teal-200 mb-5">รูปภาพกิจกรรม</h3>
                        <div className="flex flex-wrap gap-4">
                          {activity.photos.slice(0, 6).map((photo) => (
                            <div key={photo.id} className="group/photo relative w-28 h-28 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 border border-purple-500/20 hover:border-teal-500/50">
                              <img 
                                src={photo.url.startsWith('http') ? photo.url : `${process.env.NEXT_PUBLIC_BASE_URL || ''}${photo.url}`}
                                alt={photo.filename}
                                className="w-full h-full object-cover group-hover/photo:scale-110 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/30 transition-colors duration-300"></div>
                            </div>
                          ))}
                          {activity.photos.length > 6 && (
                            <div className="w-28 h-28 bg-gradient-to-br from-purple-500/20 to-teal-500/20 rounded-xl flex flex-col items-center justify-center text-teal-300 shadow-lg hover:shadow-2xl transition-all duration-300 hover:from-purple-500/40 hover:to-teal-500/40 cursor-pointer border border-purple-500/30 hover:border-teal-500/60 transform hover:scale-110">
                              <span className="text-lg font-bold">+{activity.photos.length - 6}</span>
                              <span className="text-xs text-teal-300/70">ภาพเพิ่มเติม</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Bottom gradient bar */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  </div>
                </div>
              </div>
            ))}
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