// app/students/[id]/activities/[activityId]/page.tsx
import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ActivityDetailPage({
  params,
}: {
  params: { id: string; activityId: string };
}) {
  const { id: studentId, activityId } = params;

  const activity = await prisma.studentActivity.findUnique({
    where: { id: Number(activityId) },
    include: {
      photos: true,
      student: true,
    },
  });

  if (!activity || activity.studentId !== studentId) {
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
            href={`/students/${studentId}/activities`}
            className="group inline-flex items-center px-4 py-2 text-teal-300 hover:text-teal-100 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            กลับไปหน้ากิจกรรม
          </Link>
        </div>

        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl mb-8">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-30"></div>
          <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl p-8 shadow-2xl border border-purple-500/20">
            <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent mb-6 animate-text">
              {activity.title}
            </h1>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                <p className="text-lg text-teal-200 font-semibold">นิสิต: <span className="text-teal-300">{activity.student?.name}</span></p>
              </div>
              
              <p className="text-teal-200/90 text-lg leading-relaxed">
                {activity.detail || "ไม่มีรายละเอียด"}
              </p>
              
              <div className="flex items-center text-teal-300/80 pt-2">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(activity.date).toLocaleDateString("th-TH", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        {activity.photos.length > 0 ? (
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-600 to-purple-600 rounded-3xl blur opacity-30"></div>
            <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl p-8 shadow-2xl border border-teal-500/20">
              <h2 className="text-3xl font-bold text-white mb-8">รูปภาพกิจกรรม <span className="text-teal-300">({activity.photos.length} รูป)</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activity.photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-purple-500/20 hover:border-teal-500/50"
                  >
                    <div className="relative w-full aspect-square bg-purple-900/50">
                      <img
                        src={photo.url.startsWith("http") ? photo.url : `${process.env.NEXT_PUBLIC_BASE_URL || ""}${photo.url}`}
                        alt={photo.filename}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/0 group-hover:from-black/80 group-hover:via-black/40 transition-colors duration-300 flex flex-col items-end justify-between p-4">
                        <Link
                          href={`/students/${studentId}/activities/${activityId}/photos/${photo.id}/edit`}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 py-2 bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white text-sm font-bold rounded-lg shadow-lg transform hover:scale-110 transition-transform"
                        >
                          แก้ไข
                        </Link>
                        <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-sm font-semibold text-teal-300">{photo.filename}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-20"></div>
            <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl rounded-3xl p-12 text-center shadow-2xl border border-purple-500/20">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-teal-400/30">
                <svg className="w-10 h-10 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-teal-200 mb-2">ยังไม่มีรูปภาพ</h3>
              <p className="text-teal-300/60">เพิ่มรูปภาพสำหรับกิจกรรมนี้</p>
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