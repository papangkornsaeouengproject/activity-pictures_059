"use client";

import { Student, StudentActivity } from "@prisma/client";
import { useState, DragEvent } from "react";
import Image from "next/image";

interface UploadFormProps {
  students: Student[];
  activities: StudentActivity[];
}

export default function UploadForm({ students, activities }: UploadFormProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [studentId, setStudentId] = useState("");
  const [activityId, setActivityId] = useState("");
  const [uploaded, setUploaded] = useState<any[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (newFiles: FileList | null) => {
    if (newFiles) {
      setFiles((prev) => [...prev, ...Array.from(newFiles)]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles) {
      handleFileChange(droppedFiles);
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleUpload = async () => {
    if (!studentId || !activityId || files.length === 0) {
      alert("กรุณาเลือกข้อมูลให้ครบถ้วนและเลือกไฟล์ก่อนอัปโหลด");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("studentId", studentId);
    formData.append("activityId", activityId);

    files.forEach((file) => formData.append("files", file));

    try {
      const res = await fetch("/api/student-activities/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setUploaded(data.photos);
        setFiles([]); // Clear files after successful upload
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (error: any) {
      alert(`เกิดข้อผิดพลาด: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const selectedStudent = students.find(s => s.id === studentId);
  const selectedActivity = activities.find(a => a.id === Number(activityId));

  return (
    <div className="space-y-8">
      {/* Form Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-orange-100">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent mb-2">
          อัปโหลดรูปภาพกิจกรรม
        </h2>
        <p className="text-gray-600">เลือกนิสิต กิจกรรม และรูปภาพที่ต้องการอัปโหลด</p>
      </div>

      {/* Student Selection */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100">
        <label className="block text-lg font-semibold text-gray-700 mb-3">
          <svg className="w-5 h-5 inline mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          เลือกนิสิต
        </label>
        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all bg-white/90"
        >
          <option value="">-- เลือกรหัสนิสิต --</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.id} - {s.name}
            </option>
          ))}
        </select>
        
        {selectedStudent && (
          <div className="mt-3 p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <p className="text-blue-800 font-medium">✓ เลือกแล้ว: {selectedStudent.name}</p>
          </div>
        )}
      </div>

      {/* Activity Selection */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100">
        <label className="block text-lg font-semibold text-gray-700 mb-3">
          <svg className="w-5 h-5 inline mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          เลือกกิจกรรม
        </label>
        <select
          value={activityId}
          onChange={(e) => setActivityId(e.target.value)}
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-200 focus:outline-none transition-all bg-white/90"
        >
          <option value="">-- เลือกกิจกรรม --</option>
          {activities.map((act) => (
            <option key={act.id} value={act.id}>
              {new Date(act.date).toLocaleDateString("th-TH")} - {act.title}
            </option>
          ))}
        </select>

        {selectedActivity && (
          <div className="mt-3 p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
            <p className="text-orange-800 font-medium">✓ เลือกแล้ว: {selectedActivity.title}</p>
            <p className="text-orange-600 text-sm">{new Date(selectedActivity.date).toLocaleDateString("th-TH")}</p>
          </div>
        )}
      </div>

      {/* File Upload Area */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100">
        <label className="block text-lg font-semibold text-gray-700 mb-3">
          <svg className="w-5 h-5 inline mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          เลือกรูปภาพ
        </label>
        
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            isDragging 
              ? "border-blue-500 bg-gradient-to-br from-blue-50 to-orange-50 scale-105" 
              : "border-gray-300 hover:border-orange-400 hover:bg-gradient-to-br hover:from-blue-50 hover:to-orange-50"
          }`}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFileChange(e.target.files)}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-xl font-semibold text-gray-700 mb-2">
              ลากไฟล์มาวางที่นี่ หรือ คลิกเพื่อเลือกไฟล์
            </p>
            <p className="text-gray-500">
              รองรับไฟล์รูปภาพเท่านั้น (JPG, PNG, GIF)
            </p>
          </label>
        </div>
      </div>

      {/* Selected Files Preview */}
      {files.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ไฟล์ที่เลือก ({files.length} ไฟล์)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {files.map((file, i) => (
              <div key={i} className="group relative">
                <div className="relative w-full h-24 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-all">
                  <Image
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  
                  {/* Remove button */}
                  <button
                    onClick={() => removeFile(i)}
                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs text-gray-600 mt-1 truncate">{file.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={loading || files.length === 0 || !studentId || !activityId}
        className={`w-full py-4 px-6 rounded-2xl font-bold text-lg shadow-lg transition-all duration-300 transform ${
          loading || files.length === 0 || !studentId || !activityId
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-500 to-orange-500 text-white hover:from-blue-600 hover:to-orange-600 hover:scale-[1.02] hover:shadow-xl"
        }`}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            กำลังอัปโหลด...
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            อัปโหลดรูปภาพ
          </div>
        )}
      </button>

      {/* Success Message */}
      {uploaded.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-green-200">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-800">อัปโหลดสำเร็จ! 🎉</h3>
              <p className="text-green-600">อัปโหลดรูปภาพ {uploaded.length} ไฟล์เรียบร้อยแล้ว</p>
            </div>
          </div>
          
          <div className="space-y-2">
            {uploaded.map((photo, index) => (
              <div key={photo.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center">
                  <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                    {index + 1}
                  </span>
                  <span className="font-medium text-green-800">{photo.filename}</span>
                </div>
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors"
                >
                  ดูรูป
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}