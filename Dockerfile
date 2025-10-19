# STAGE 1: deps - ติดตั้ง dependencies
FROM node:24-alpine
WORKDIR /app

# คัดลอก package.json และ lock file
COPY package.json package-lock.json* ./

# ติดตั้ง dependencies สำหรับ production
RUN npm install 

# STAGE 2: builder - Build แอปพลิเคชัน
# FROM node:20-alpine AS builder
# WORKDIR /app

# คัดลอก dependencies จาก stage 'deps'
# COPY --from=deps /app/node_modules ./node_modules

# คัดลอกโค้ดทั้งหมด
COPY . .

# สร้าง Prisma Client (จำเป็นสำหรับ production build)
RUN npx prisma generate

# Build แอปพลิเคชัน Next.js
# RUN npm run build

# STAGE 3: runner - สร้าง Production image สุดท้าย
# FROM node:20-alpine AS runner
# WORKDIR /app

# # ตั้งค่า Environment เป็น production
# ENV NODE_ENV production

# # คัดลอกไฟล์ที่จำเป็นจาก stage 'builder'
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/package.json ./package.json

# # คัดลอก build output ของ Next.js
# COPY --from=builder --chown=node:node /app/.next/standalone ./
# COPY --from=builder --chown=node:node /app/.next/static ./.next/static

# Expose port 3000
EXPOSE 3000

# คำสั่งสำหรับรัน Production server
CMD ["npm", "run", "dev"]