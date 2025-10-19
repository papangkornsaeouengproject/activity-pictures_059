// app/api/photos/[photoId]/route.ts
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export async function GET(
  request: NextRequest,
  { params }: { params: { photoId: string } }
) {
  try {
    const id = Number(params.photoId);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid photo ID" }, { status: 400 });
    const photo = await prisma.studentActivityPhoto.findUnique({
      where: { id },
    });

    if (!photo) {
      return NextResponse.json(
        { error: "ไม่พบรูปภาพ" },
        { status: 404 }
      );
    }

    return NextResponse.json(photo);
  } catch (error) {
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { photoId: string } }
) {
  try {
    const id = Number(params.photoId);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid photo ID" }, { status: 400 });

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const filename = formData.get("filename") as string;

    if (!filename) {
      return NextResponse.json({ error: "กรุณาระบุชื่อไฟล์" }, { status: 400 });
    }

    // Case 1: New file is uploaded
    if (file) {
      const oldPhoto = await prisma.studentActivityPhoto.findUnique({ where: { id } });

      // Save new file
      const buffer = Buffer.from(await file.arrayBuffer());
      const newFilenameUUID = `${randomUUID()}-${file.name}`;
      const uploadsDir = path.join(process.cwd(), "public/uploads");
      await mkdir(uploadsDir, { recursive: true });
      await writeFile(path.join(uploadsDir, newFilenameUUID), buffer);

      const newUrl = `/uploads/${newFilenameUUID}`;

      // Update database with new file info
      const updatedPhoto = await prisma.studentActivityPhoto.update({
        where: { id },
        data: { filename: file.name, url: newUrl },
      });

      // Delete old file if it exists and is a local upload
      if (oldPhoto && oldPhoto.url.startsWith("/uploads/")) {
        const oldFilePath = path.join(process.cwd(), "public", oldPhoto.url);
        try {
          await unlink(oldFilePath);
        } catch (e) {
          console.error("Failed to delete old file:", oldFilePath, e);
        }
      }

      return NextResponse.json(updatedPhoto);
    } 
    // Case 2: Only text fields are updated
    else {
      const url = formData.get("url") as string;
      if (!url) return NextResponse.json({ error: "กรุณาระบุ URL" }, { status: 400 });

      const updatedPhoto = await prisma.studentActivityPhoto.update({
        where: { id },
        data: { filename, url },
      });

      return NextResponse.json(updatedPhoto);
    }
  } catch (error) {
    return NextResponse.json(
      { error: "ไม่สามารถอัปเดตรูปภาพ" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { photoId: string } }
) {
  try {
    const id = Number(params.photoId);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid photo ID" }, { status: 400 });

    await prisma.studentActivityPhoto.delete({
      where: { id },
    });

    return NextResponse.json({ message: "ลบสำเร็จ" });
  } catch (error) {
    return NextResponse.json(
      { error: "ไม่สามารถลบรูปภาพ" },
      { status: 500 }
    );
  }
}
