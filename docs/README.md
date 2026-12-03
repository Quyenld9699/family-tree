# Tài liệu hệ thống Family Tree

> Bộ tài liệu này được đối chiếu với mã nguồn workspace ngày **03/12/2026**. Mã nguồn và cấu hình đang chạy là nguồn chân lý; tài liệu giải thích hành vi hiện có, không thay thế source code.

## Đọc nhanh

- **AI Agent bắt đầu ở đây:** đọc [Tổng quan kiến trúc](technical/architecture.md), sau đó mở tài liệu nghiệp vụ hoặc kỹ thuật đúng mảng đang sửa.
- **Người tìm hiểu sản phẩm:** đọc [Tổng quan nghiệp vụ](business/overview.md) → [Quy tắc và luồng người dùng](business/rules-and-flows.md).
- **Thay đổi dữ liệu hoặc API:** đọc [Mô hình dữ liệu và API](technical/data-model-api.md) cùng [Backend, xác thực và sự kiện](technical/backend-auth-events.md).
- **Thay đổi cây:** đọc [Frontend và thuật toán cây](technical/frontend-and-tree.md).
- **Upload ảnh:** đọc [Gallery và lưu trữ ảnh](technical/media-gallery.md).
- **Chạy hoặc deploy:** đọc [Vận hành và triển khai](technical/operations-deployment.md).

## Sơ đồ tài liệu

### Nghiệp vụ

1. [Tổng quan nghiệp vụ](business/overview.md) — mục tiêu, phạm vi và thuật ngữ.
2. [Quy tắc và luồng người dùng](business/rules-and-flows.md) — vai trò, quyền, quy tắc hồ sơ/quan hệ, các luồng chính và điểm cần lưu ý.

### Kỹ thuật

1. [Tổng quan kiến trúc](technical/architecture.md) — thành phần, ranh giới frontend/backend và đường đi dữ liệu.
2. [Mô hình dữ liệu và API](technical/data-model-api.md) — MongoDB, quan hệ collection, endpoint và quyền.
3. [Frontend và thuật toán cây](technical/frontend-and-tree.md) — routes, cache, dữ liệu public, pipeline React Flow và layout.
4. [Backend, xác thực và sự kiện](technical/backend-auth-events.md) — module NestJS, JWT/roles, đồng bộ lịch, thông báo.
5. [Gallery và lưu trữ ảnh](technical/media-gallery.md) — upload, Cloudinary, cập nhật avatar và giới hạn serverless.
6. [Vận hành và triển khai](technical/operations-deployment.md) — lệnh chạy, biến môi trường, Vercel, cron và chẩn đoán.

## Nguyên tắc cho AI Agent

1. Bắt đầu bằng tài liệu này; theo liên kết tới đúng domain thay vì nạp toàn bộ repository.
2. Kiểm tra code và cấu hình thực tế trước khi sửa. Các file thiết kế/plan cũ dưới `docs/superpowers/` có thể mô tả quyết định lịch sử; khi mâu thuẫn, hành vi code hiện tại thắng.
3. Sau khi thay đổi code ảnh hưởng hành vi, luồng, thuật toán, biến, interface hoặc dependency, chạy `graphify update .` theo [quy tắc workspace](../AGENTS.md).
4. Không đọc hoặc ghi giá trị secret vào tài liệu. Chỉ ghi tên biến môi trường và mục đích.
5. Khi cập nhật code, cập nhật tài liệu liên quan nếu API, mô hình dữ liệu, quy tắc nghiệp vụ hoặc vận hành thay đổi.

## Bản đồ nhanh

| Khu vực | Mã nguồn chính | Tài liệu |
|---|---|---|
| Hồ sơ và quan hệ | `backend/src/modules/{person,spouse,parent-child}/` | [Data model/API](technical/data-model-api.md), [Nghiệp vụ](business/rules-and-flows.md) |
| Cây gia phả | `frontend/src/views/utils/`, `frontend/src/components/FamilyTree/` | [Frontend và cây](technical/frontend-and-tree.md) |
| Xác thực | `backend/src/modules/auth/`, `frontend/src/context/AuthContext.tsx` | [Backend/auth/events](technical/backend-auth-events.md) |
| Sự kiện | `backend/src/modules/event/`, `frontend/src/views/Events/` | [Backend/auth/events](technical/backend-auth-events.md), [Nghiệp vụ](business/rules-and-flows.md) |
| Ảnh | `backend/src/modules/gallery/`, `backend/src/modules/cloudinary/`, `frontend/src/components/Gallery/` | [Gallery](technical/media-gallery.md) |
| Deploy | `backend/src/server.ts`, `backend/vercel.json`, `frontend/` | [Vận hành/deploy](technical/operations-deployment.md) |

