import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Content Container */}
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-24">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="mb-6 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-teal-500 rounded-2xl blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-purple-900 to-slate-900 px-8 py-4 rounded-2xl border border-purple-500/20">
                <p className="text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400 uppercase tracking-widest">ยินดีต้อนรับ</p>
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent animate-text">
            ระบบบันทึกกิจกรรมนิสิต
          </h1>
          
          <p className="text-lg md:text-xl text-purple-200/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            จัดการและบันทึกกิจกรรมของนิสิตอย่างมืออาชีพ
          </p>

          <div className="flex gap-2 justify-center mb-8">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mb-16">
          {/* Students Button */}
          <Link 
            href="/students" 
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-purple-600/40 to-teal-600/40 backdrop-blur-xl px-8 py-8 rounded-2xl border border-purple-400/30 hover:border-teal-400/50 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">ดูรายชื่อนิสิต</h3>
                <p className="text-sm text-purple-200/60 text-center">เรียกดูและจัดการข้อมูลนิสิตทั้งหมด</p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-teal-400 rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          </Link>

          {/* Upload Button */}
          <Link 
            href="/student-activities/upload" 
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-teal-600/40 to-purple-600/40 backdrop-blur-xl px-8 py-8 rounded-2xl border border-teal-400/30 hover:border-purple-400/50 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl group-hover:-translate-y-1 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">อัปโหลดรูปกิจกรรม</h3>
                <p className="text-sm text-teal-200/60 text-center">เพิ่มรูปภาพกิจกรรมใหม่ของนิสิต</p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-purple-400 rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          </Link>
        </div>

        {/* Floating cards decoration */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-4xl opacity-50 pointer-events-none">
          <div className="h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-2xl backdrop-blur-sm border border-purple-400/20 transform hover:translate-y-2 transition-transform"></div>
          <div className="h-32 bg-gradient-to-br from-teal-500/20 to-transparent rounded-2xl backdrop-blur-sm border border-teal-400/20 transform hover:translate-y-2 transition-transform" style={{animationDelay: '0.2s'}}></div>
          <div className="h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-2xl backdrop-blur-sm border border-purple-400/20 transform hover:translate-y-2 transition-transform" style={{animationDelay: '0.4s'}}></div>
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