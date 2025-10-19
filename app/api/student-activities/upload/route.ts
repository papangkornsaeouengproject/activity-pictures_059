// app/api/student-activities/upload/route.ts
import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const studentId = formData.get("studentId") as string;
    const activityId = Number(formData.get("activityId"));
    const files = formData.getAll("files") as File[];

    // --- Input Validation ---
    if (!studentId || !activityId || files.length === 0) {
      return NextResponse.json(
        { success: false, error: "Missing studentId, activityId, or files" },
        { status: 400 }
      );
    }

    const uploadedPhotos = [];
    const uploadsDir = path.join(process.cwd(), "public/uploads");

    // --- Ensure upload directory exists ---
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch (error) {
      console.error("Failed to create upload directory", error);
      return NextResponse.json({ success: false, error: "Server setup error" }, { status: 500 });
    }

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = `${randomUUID()}-${file.name}`;
      await writeFile(path.join(uploadsDir, filename), buffer);

      const url = `/uploads/${filename}`;
      const photo = await prisma.studentActivityPhoto.create({
        data: { activityId, filename: file.name, url },
      });

      uploadedPhotos.push(photo);
    }

    return NextResponse.json({ success: true, photos: uploadedPhotos });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, error: "Upload failed" }, { status: 500 });
  }
}
