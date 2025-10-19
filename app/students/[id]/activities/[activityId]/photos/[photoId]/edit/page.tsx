// app/students/[id]/activities/[activityId]/photos/[photoId]/edit/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Photo {
  id: number;
  filename: string;
  url: string;
}

interface FormState {
  filename: string;
  url: string;
}

export default function EditPhotoPage() {
  const params = useParams();
  const router = useRouter();
  const { id: studentId, activityId, photoId } = params;

  const [newFile, setNewFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<FormState>({ filename: "", url: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchPhoto();
  }, [photoId]);

  const fetchPhoto = async () => {
    try {
      const res = await fetch(`/api/photos/${photoId}`);
      if (!res.ok) throw new Error("ไม่สามารถโหลดข้อมูลรูปภาพ");
      const data: Photo = await res.json();
      setFormData({ filename: data.filename, url: data.url });
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const data = new FormData();
      data.append("filename", formData.filename);

      if (newFile) {
        data.append("file", newFile);
      } else {
        data.append("url", formData.url);
      }

      const res = await fetch(`/api/photos/${photoId}`, {
        method: "PUT",
        body: data,
      });

      if (!res.ok) throw new Error("ไม่สามารถบันทึกการเปลี่ยนแปลง");

      setSuccess("บันทึกสำเร็จ!");
      setTimeout(() => {
        router.push(`/students/${studentId}/activities/${activityId}`);
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("คุณแน่ใจว่าต้องการลบรูปภาพนี้?")) return;

    try {
      const res = await fetch(`/api/photos/${photoId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("ไม่สามารถลบรูปภาพ");

      setSuccess("ลบสำเร็จ!");
      setTimeout(() => {
        router.push(`/students/${studentId}/activities/${activityId}`);
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  };

  if (loading) {
    return (
      <main className="relative min-h-screen overflow-hidden flex items-center justify-center">
        <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-teal-500 mx-auto mb-6"></div>
          <p className="text-teal-300 text-lg font-semibold">กำลังโหลด...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-purple-900 via-slate-900 to-teal-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6 md:p-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            href={`/students/${studentId}/activities/${activityId}`}
            className="group inline-flex items-center px-4 py-2 text-teal-300 hover:text-teal-100 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            กลับไปรายละเอียดกิจกรรม
          </Link>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg backdrop-blur-sm animate-pulse">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-teal-500/20 border border-teal-500/50 text-teal-300 rounded-lg backdrop-blur-sm animate-pulse">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {success}
            </div>
          </div>
        )}

        {/* Main Form */}
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl blur opacity-30"></div>
          <div className="relative bg-gradient-to-br from-purple-900/40 to-teal-900/40 backdrop-blur-xl p-8 shadow-2xl border border-purple-500/20">
            <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-300 via-teal-300 to-purple-300 bg-clip-text text-transparent mb-8 animate-text">
              แก้ไขรูปภาพ
            </h1>

            {/* Photo Preview */}
            <div className="mb-8">
              <label className="block text-lg font-semibold text-teal-200 mb-4">ตัวอย่างรูปภาพ</label>
              <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl bg-purple-900/50 aspect-square border-2 border-purple-500/30 hover:border-teal-500/50 transition-all group">
                <img 
                  src={
                    newFile ? URL.createObjectURL(newFile) : 
                    (formData.url.startsWith("http") ? formData.url : `${process.env.NEXT_PUBLIC_BASE_URL || ""}${formData.url}`)
                  }
                  alt="preview"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 mt-8">
              <div>
                <label className="block text-lg font-semibold text-teal-200 mb-3">ชื่อไฟล์</label>
                <input
                  type="text"
                  value={formData.filename}
                  onChange={(e) => setFormData({ ...formData, filename: e.target.value })}
                  className="w-full px-5 py-3 bg-purple-900/40 border border-purple-500/30 focus:border-teal-500/60 rounded-xl text-white placeholder-teal-300/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all backdrop-blur-sm"
                  placeholder="เช่น photo1.jpg"
                />
              </div>

              {/* File Upload for replacement */}
              <div>
                <label className="block text-lg font-semibold text-teal-200 mb-3">เปลี่ยนรูปภาพ (เลือกไฟล์ใหม่)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      const file = e.target.files[0];
                      setNewFile(file);
                      setFormData(prev => ({ ...prev, filename: file.name }));
                    }
                  }}
                  className="w-full px-5 py-4 bg-purple-900/40 border-2 border-dashed border-purple-500/30 hover:border-teal-500/50 rounded-xl text-teal-300 placeholder-teal-300/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all backdrop-blur-sm cursor-pointer"
                />
                {newFile && (
                  <div className="flex items-center mt-3 p-3 bg-teal-500/20 border border-teal-500/40 rounded-lg backdrop-blur-sm">
                    <svg className="w-5 h-5 mr-2 text-teal-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-teal-300 font-semibold">เลือกไฟล์ใหม่แล้ว: {newFile.name}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-lg font-semibold text-teal-200 mb-3">URL รูปภาพ</label>
                <input
                  type="text"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-5 py-3 bg-purple-900/40 border border-purple-500/30 focus:border-teal-500/60 rounded-xl text-teal-200 placeholder-teal-300/40 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all backdrop-blur-sm font-mono text-sm"
                  placeholder="https://example.com/photo1.jpg"
                />
                <p className="text-teal-300/60 text-sm mt-2">
                  เปลี่ยน URL เพื่ออัปเดตรูปภาพใหม่
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 group px-6 py-4 bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 disabled:from-purple-700 disabled:to-teal-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-teal-500/50 transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{saving ? "กำลังบันทึก..." : "บันทึกการเปลี่ยนแปลง"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="group px-6 py-4 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/50 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span>ลบรูปภาพ</span>
                </button>
              </div>
            </form>
          </div>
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