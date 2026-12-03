# Vận hành và triển khai

> Liên quan: [Kiến trúc](architecture.md) · [API/schema](data-model-api.md) · [Backend/auth/events](backend-auth-events.md) · [Gallery](media-gallery.md)

## Môi trường deploy hiện tại

| Thành phần | Cấu hình |
|---|---|
| Frontend | Next.js App Router trên Vercel; URL production được ghi trong `AGENTS.md`. |
| Backend | NestJS Express adapter qua Vercel Node function; [server.ts](../../backend/src/server.ts). |
| MongoDB | URI từ `MONGODB_URI`; local Docker Compose chạy MongoDB 5.0.15. |
| Ảnh | Cloudinary. |
| Cron | Vercel Cron trong [vercel.json](../../backend/vercel.json), mỗi ngày `0 0 * * *`. |
| Swagger | `/api/v1/docs` trên API host. |

Không ghi secret hoặc giá trị env thật vào tài liệu. URL đang deploy nên xác nhận lại trong Vercel project nếu domain thay đổi.

## Biến môi trường

### Backend

| Tên | Mục đích |
|---|---|
| `PORT` | Cổng local cho `main.ts`. |
| `MONGODB_URI` | Kết nối MongoDB. |
| `JWT_SECRET_KEY` | Ký/xác minh JWT; thiếu thì khởi tạo AuthModule thất bại. |
| `ADMIN_PASSWORD` | Mật khẩu admin tĩnh khi username là `admin`. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Cloudinary secret. |
| `CRON_SECRET` | Bearer secret bảo vệ cron route. |
| `TELEGRAM_BOT_TOKEN` | Telegram Bot API; thiếu thì không gửi. |
| `TELEGRAM_CHAT_ID` | Đích gửi Telegram; thiếu thì không gửi. |

`ConfigModule` đọc `.env` và `.env.local` ở local. Vercel phải cấu hình Environment Variables cho đúng environment (Production/Preview/Development), sau đó redeploy nếu build/runtime cần giá trị mới.

### Frontend

| Tên | Mục đích |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL API có prefix `/api/v1`; giá trị được đóng gói vào client bundle. |

Fallback trong code là `http://localhost:9999/api/v1`. `NEXT_PUBLIC_*` không được dùng cho secret.

## Chạy local

### MongoDB

Trong `backend/`, `docker compose up -d` theo [docker-compose.yml](../../backend/docker-compose.yml). Compose hiện dùng credential local mặc định; không tái sử dụng chúng cho môi trường thật.

### Backend

```powershell
cd backend
npm install
npm run start:dev
```

Backend local mặc định kỳ vọng `PORT` và MongoDB URI tương ứng, ví dụ MongoDB port 27017. API prefix `/api/v1`; Swagger nằm dưới `/api/v1/docs`.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Mở `http://localhost:3000`. Để frontend local gọi backend local, `NEXT_PUBLIC_API_URL` phải trỏ tới `http://localhost:9999/api/v1` (hoặc cổng backend thực tế). Biến `NEXT_PUBLIC_*` cần khởi động lại Next dev server sau khi đổi.

## Bootstrap và điểm đồng bộ

`main.ts` (local) và `server.ts` (Vercel) phải đồng bộ khi sửa:

- `enableCors` origins/methods/credentials.
- global prefix `api/v1`.
- `ValidationPipe` options.
- Swagger setup.

Vercel handler khởi tạo Nest một lần, dùng `ExpressAdapter`, sau đó `app.init()`. Không gọi `app.listen()` trong serverless handler.

## Vận hành và chẩn đoán

- API trả 401: kiểm tra token, `JWT_SECRET_KEY` đồng bộ giữa môi trường login/API, token gửi trong Bearer header.
- CORS: xem `Origin` thực tế và phản hồi preflight; domain preview Vercel không tự được cho phép nếu chưa nằm trong allowlist.
- `/events` trống: kiểm tra token và response của `/api/v1/event`; dịch vụ frontend không authenticated trả `[]`.
- Event không có cho dữ liệu Person cũ: admin gọi thao tác `sync-all`; tạo/sửa Person mới tự sync.
- Telegram không gửi: kiểm tra cron invocation, `CRON_SECRET`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`; thiếu Telegram credentials là warning, không phải crash.
- Upload lỗi: lấy status/response/kích thước file từ Network và xem Vercel Function logs; xem [Gallery troubleshooting](media-gallery.md#lưu-ý-khi-chẩn-đoán-lỗi).
- Ảnh Next Image không tải: kiểm tra `remotePatterns` trong `frontend/next.config.ts` (Cloudinary domain đã được khai báo).

## Lệnh xác minh

Các lệnh có sẵn:

- Frontend: `npm run lint`, `npm run build` trong `frontend/`.
- Backend: `npm run build`, `npm test` trong `backend/`.
- Swagger khi backend chạy: mở `/api/v1/docs`.

Chọn xác minh theo phạm vi thay đổi. Không chạy frontend build khi chưa được người dùng cho phép; không đưa credential vào output.

