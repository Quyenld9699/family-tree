# Gallery và lưu trữ ảnh

> Liên quan: [Mô hình dữ liệu/API](data-model-api.md) · [Backend/auth/events](backend-auth-events.md) · [Operations/deploy](operations-deployment.md) · [Quy tắc nghiệp vụ](../business/rules-and-flows.md)

## Thành phần

- Frontend upload UI: `frontend/src/components/Gallery/Gallery.tsx`; cập nhật avatar trực tiếp từ `PersonDetailModal.tsx`.
- HTTP service: `frontend/src/services/galleryService.ts` dùng Axios client chung.
- API: `POST /api/v1/gallery/upload`, field file tên **`file`**, multipart form fields optional: `personId`, `spouseId`, `description`, `eventDate`, `setAsAvatar`.
- Backend: `GalleryController` dùng `FileInterceptor('file')`, `GalleryService` nhận file rồi gọi Cloudinary service.
- Storage: Cloudinary folder `family-tree`; MongoDB giữ `url`, `publicId`, `type`, Person/Spouse ID, description và eventDate.
- Trang admin: `/gallery`, hiển thị riêng cho admin ở sidebar; chỉ quản lý các tài nguyên `IMAGE` còn được tham chiếu trong collection Gallery.

## Luồng upload

```mermaid
sequenceDiagram
  participant UI as Gallery/Avatar UI
  participant API as NestJS GalleryController
  participant S as GalleryService
  participant C as Cloudinary
  participant DB as MongoDB
  UI->>API: multipart FormData (Bearer JWT)
  API->>API: JWT + role admin/editor
  API->>S: UploadedFile + Body
  S->>C: upload_stream(file.buffer)
  C-->>S: secure_url + public_id
  S->>DB: lưu Gallery metadata
  opt setAsAvatar=true và có personId
    S->>DB: Person.avatar = Gallery.url
  end
  S-->>UI: Gallery record
```

Xóa ảnh: backend tìm metadata, xóa Cloudinary public ID, rồi xóa record MongoDB. Nếu Cloudinary delete lỗi, bước xóa metadata có thể không xảy ra.

## Trang quản lý ảnh admin

- `GET /gallery/admin/assets` nhóm record theo `publicId` để một Cloudinary asset chỉ xuất hiện một lần; hỗ trợ cursor pagination, tìm theo public ID/mô tả, folder, ảnh có/chưa liên kết, sắp xếp ngày/dung lượng.
- `GET /gallery/admin/summary` cộng dung lượng trên các public ID duy nhất được Gallery tham chiếu. Nếu asset mất trên Cloudinary, không cộng bytes và đánh dấu không khả dụng.
- `GET /gallery/admin/usage` đọc Usage API của toàn Cloudinary account. Số liệu này khác tổng của website vì account có thể chứa asset ngoài Gallery, biến thể dẫn xuất và dữ liệu khác. Usage được cache backend 5 phút; `?refresh=true` yêu cầu lấy mới.
- Schema Gallery lưu `bytes`, `format`, `width`, `height`, `folder`, `cloudinaryAvailable`; endpoint admin đồng bộ bổ sung các trường này cho ảnh cũ từ Cloudinary API.
- Xóa từ trang admin sẽ xóa Cloudinary image trước, sau đó xóa các record IMAGE cùng public ID và gỡ `Person.avatar` trỏ đúng URL cũ. Nếu dọn MongoDB lỗi sau khi Cloudinary đã xóa, API trả trạng thái `partial` để admin có thể rà soát.
- Tối ưu ảnh tạo public ID mới, chuyển sang WebP và có thể giới hạn chiều rộng/chiều cao. Chỉ cập nhật mọi Gallery IMAGE record và avatar Person nếu candidate nhỏ hơn; sau khi cập nhật mới xóa Cloudinary asset cũ. Nếu MongoDB cập nhật lỗi, service rollback tốt nhất và dọn candidate; lỗi dọn candidate/asset cũ trả trạng thái cần kiểm tra.
- Thumbnail được resize bằng URL transformation Cloudinary. Các thumbnail và preview dùng `next/image` với `unoptimized`, vì Cloudinary đã trả biến thể; tránh Next tạo thêm một lớp tối ưu/đệm cho ảnh.
- Trang có grid/list, chọn theo trang, xem trước, tìm/lọc, xóa và tối ưu theo lô (tối đa hai ảnh xử lý đồng thời ở UI). Các thao tác xóa có hộp xác nhận.

## Avatar và gallery

- Avatar Person là URL trong `Person.avatar`; gallery record có thể giữ cùng URL.
- Khi upload gallery với `setAsAvatar=true` và `personId`, service cập nhật Person.avatar sau khi save Gallery.
- UI sau upload invalidates gallery query; avatar flow gọi callback/refetch.
- Upload route yêu cầu JWT và role admin/editor; guest không thể upload.
- `Gallery.type` có enum IMAGE/VIDEO nhưng controller hiện chỉ nhận `FileInterceptor` ảnh đơn; chưa thấy luồng video hoạt động.

## Lưu ý khi chẩn đoán lỗi

1. Xác nhận frontend base URL (`NEXT_PUBLIC_API_URL`) đúng deployment và request có `Authorization` hợp lệ.
2. Trong DevTools Network, kiểm tra URL, OPTIONS preflight, status/response của POST và kích thước request. Lỗi Axios `Network Error` không tự chỉ ra backend/Cloudinary; có thể do CORS, request bị chặn ở edge/function hoặc kết nối bị ngắt.
3. CORS trong `backend/src/main.ts` và `backend/src/server.ts` hiện cho phép domain production `https://dong-ho-le-dinh.vercel.app` và `http://localhost:3000`; thêm domain preview/custom phải đồng bộ hai nơi.
4. Backend cần `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`; code hiện không xác thực đủ `file` null, MIME hoặc dung lượng trước khi dùng `file.buffer`.
5. Upload hiện đi xuyên qua Vercel Function và dùng Multer memory buffer. Theo [Vercel Function limits](https://vercel.com/docs/functions/limitations), giới hạn request body mặc định là 4.5 MB. Tài liệu Vercel hiện có beta 20 MiB cần `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1`, Node/Python/Bun runtime phù hợp, Fluid Compute và cấu hình Performance 4 GB; chưa có bằng chứng workspace đã bật lựa chọn này. Upload trực tiếp Cloudinary theo chữ ký backend là hướng phù hợp hơn nếu cần file lớn, nhưng cần thiết kế và triển khai riêng.

## Rủi ro vận hành đã thấy trong code

- Multer mặc định đưa file vào memory; nhiều upload lớn đồng thời tiêu tốn RAM.
- Chưa có giới hạn MIME/file size tường minh trong controller.
- Chưa có cleanup ảnh khi xóa Person/Spouse; MongoDB metadata và Cloudinary object có thể còn mồ côi.
- Frontend cần gửi FormData để browser/Axios đặt boundary đúng; không tự serialize thành JSON.

