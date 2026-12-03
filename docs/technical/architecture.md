# Tổng quan kiến trúc

> Liên quan: [Business overview](../business/overview.md) · [Data/API](data-model-api.md) · [Frontend/tree](frontend-and-tree.md) · [Backend/auth/events](backend-auth-events.md) · [Vận hành/deploy](operations-deployment.md)

## Tóm tắt

Workspace có hai ứng dụng độc lập:

- `frontend/`: Next.js App Router, React 19, TypeScript, Tailwind v4, shadcn/ui và `@xyflow/react`.
- `backend/`: NestJS, Express adapter, MongoDB/Mongoose; deploy serverless trên Vercel.

Phiên bản khai báo hiện tại trong manifest: Next.js `16.4.6`, React `19.3.1`, NestJS `12.6.3`, Mongoose `8.x`, `@xyflow/react` `12.4.3`. Kiểm tra [frontend/package.json](../../frontend/package.json) và [backend/package.json](../../backend/package.json) trước khi dựa vào phiên bản này.

## Sơ đồ thành phần

```mermaid
flowchart LR
  Browser[Trình duyệt]
  Next[Frontend Next.js<br/>Vercel]
  Static[JSON public trong frontend]
  Nest[Backend NestJS API<br/>Vercel Functions]
  Mongo[(MongoDB)]
  Cloudinary[(Cloudinary)]
  Cron[Vercel Cron]
  Telegram[Telegram Bot API]

  Browser --> Next
  Next -->|không có token: dữ liệu public| Static
  Next -->|Bearer JWT: API /api/v1| Nest
  Nest --> Mongo
  Nest --> Cloudinary
  Cron -->|GET daily-notify + CRON_SECRET| Nest
  Nest --> Telegram
```

## Đường đi dữ liệu quan trọng

### Dựng cây

`Root` → `useFamilyData` → `personService`/`spouseService`/`parentChildService` → dữ liệu API hoặc JSON tĩnh → `FamilyTreeFlow` → `buildGenerations` → `calculateNodePositions` → `renderFamilyTree` → React Flow.

Ba nguồn đầu vào được cache độc lập bằng React Query. Sau thao tác ghi, modal/route refetch các danh sách để dựng lại cây; chi tiết ở [Frontend và thuật toán cây](frontend-and-tree.md).

### Đồng bộ event

`PersonService.create/update` → `EventService.syncPersonEvents` → đổi `death` dương lịch thành rule âm lịch + upsert rule sinh nhật dương lịch. Event occurrence được tính khi truy vấn/cron, không lưu từng năm thành event instance. Xem [Backend, xác thực và sự kiện](backend-auth-events.md).

### Upload ảnh

Frontend tạo multipart `FormData` → `POST /api/v1/gallery/upload` → JWT/role guards → Multer memory buffer → Cloudinary upload stream → metadata MongoDB → cập nhật avatar nếu yêu cầu. Upload hiện đi qua Vercel Function; giới hạn/khuyến cáo ở [Gallery](media-gallery.md).

## Ranh giới và phụ thuộc

- MongoDB là nguồn dữ liệu thật cho user đã xác thực.
- JSON trong `frontend/src/data/` là fixture cho khách chưa đăng nhập; không có đồng bộ tự động từ database.
- Backend được chia feature module: `user`, `auth`, `person`, `spouse`, `parent-child`, `gallery`, `cloudinary`, `event`.
- Person module phụ thuộc EventService để duy trì event; EventService truy vấn Person model trực tiếp thay vì gọi ngược PersonService, hạn chế vòng phụ thuộc.
- Cloudinary giữ binary ảnh; MongoDB chỉ giữ URL, public ID và quan hệ metadata.
- Telegram là tích hợp một chiều phục vụ nhắc lịch; app không nhận webhook Telegram theo code hiện tại.

## Cấu trúc thư mục nên biết

```text
frontend/src/app/                 # route pages/layout
frontend/src/components/          # UI, modal, React Flow nodes, shared shell
frontend/src/hooks/               # React Query hooks
frontend/src/services/            # HTTP/API + fallback JSON
frontend/src/views/utils/         # generation, positions, node/edge renderer
frontend/src/data/                # dataset public tĩnh
backend/src/modules/              # feature modules và schemas
backend/src/common/               # role decorators/guards
backend/src/server.ts             # Vercel handler
backend/src/main.ts               # local Nest bootstrap
backend/vercel.json               # cron schedule
docs/business/                    # phân tích nghiệp vụ
docs/technical/                   # phân tích kỹ thuật
```

## Nguồn chân lý và thiết kế lịch sử

Các tài liệu thiết kế cũ dưới `docs/superpowers/specs/` có thể nêu quyết định đã thay đổi. Ví dụ event triggers hiện có `week_start`, và API hiện trả cấu trúc/guard theo code đang chạy. Xác nhận lại controller/service hiện hành trước khi thay đổi hoặc mở rộng chức năng.

