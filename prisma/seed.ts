import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ล้างข้อมูลเก่า (ถ้าต้องการ)
  await prisma.studentActivityPhoto.deleteMany({});
  await prisma.studentActivity.deleteMany({});
  await prisma.student.deleteMany({});

  // สร้างนักเรียนตัวอย่าง
  const student1 = await prisma.student.create({
    data: {
      id: "S001",
      name: "Papangkorn Saeoueng",
      activities: {
        create: [
          {
            title: "กิจกรรมแนะแนว",
            detail: "เข้าร่วมกิจกรรมแนะแนวโรงเรียน",
            date: new Date("2025-09-25T10:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo1.jpg", url: "https://example.com/photo1.jpg" },
                { filename: "photo2.jpg", url: "https://example.com/photo2.jpg" },
              ],
            },
          },
          {
            title: "กิจกรรมค่ายภาษา",
            detail: "ค่ายภาษาอังกฤษสำหรับนักเรียน",
            date: new Date("2025-09-20T09:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo3.jpg", url: "https://example.com/photo3.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  const student2 = await prisma.student.create({
    data: {
      id: "S002",
      name: "A B",
      activities: {
        create: [
          {
            title: "กิจกรรมกีฬา",
            detail: "แข่งขันฟุตบอลภายในโรงเรียน",
            date: new Date("2025-09-15T14:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo4.jpg", url: "https://example.com/photo4.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  const student3 = await prisma.student.create({
    data: {
      id: "S003",
      name: "จิรายุ สมใจ",
      activities: {
        create: [
          {
            title: "กิจกรรมวิทยาศาสตร์",
            detail: "แสดงผลงานวิทยาศาสตร์ในงานวิทยาศาสตร์ประจำปี",
            date: new Date("2025-09-30T08:30:00.000Z"),
            photos: {
              create: [
                { filename: "photo5.jpg", url: "https://example.com/photo5.jpg" },
                { filename: "photo6.jpg", url: "https://example.com/photo6.jpg" },
                { filename: "photo7.jpg", url: "https://example.com/photo7.jpg" },
              ],
            },
          },
          {
            title: "กิจกรรมสนับสนุนชุมชน",
            detail: "ทำความสะอาดและปลูกต้นไม้ในชุมชน",
            date: new Date("2025-09-10T07:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo8.jpg", url: "https://example.com/photo8.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  const student4 = await prisma.student.create({
    data: {
      id: "S004",
      name: "สิรินุช ศรีสวัสดิ์",
      activities: {
        create: [
          {
            title: "กิจกรรมศิลปะ",
            detail: "จัดแสดงศิลปะนักเรียนในโรงหมeatre",
            date: new Date("2025-09-28T18:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo9.jpg", url: "https://example.com/photo9.jpg" },
                { filename: "photo10.jpg", url: "https://example.com/photo10.jpg" },
              ],
            },
          },
          {
            title: "กิจกรรมดนตรี",
            detail: "ร่วมวงดนตรีของโรงเรียน",
            date: new Date("2025-09-12T15:30:00.000Z"),
            photos: {
              create: [
                { filename: "photo11.jpg", url: "https://example.com/photo11.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  const student5 = await prisma.student.create({
    data: {
      id: "S005",
      name: "ธนพล พิมพ์สำเร็จ",
      activities: {
        create: [
          {
            title: "กิจกรรมอาสาสมัคร",
            detail: "เข้าร่วมกิจกรรมอาสาสมัครช่วยเหลือผู้พิการ",
            date: new Date("2025-09-22T09:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo12.jpg", url: "https://example.com/photo12.jpg" },
                { filename: "photo13.jpg", url: "https://example.com/photo13.jpg" },
                { filename: "photo14.jpg", url: "https://example.com/photo14.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  console.log("✅ Seed finished!");
  console.log(`✅ สร้างนักเรียน 5 คน: ${student1.name}, ${student2.name}, ${student3.name}, ${student4.name}, ${student5.name}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });