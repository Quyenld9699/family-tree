# Mô hình dữ liệu và API

> Liên quan: [Quy tắc nghiệp vụ](../business/rules-and-flows.md) · [Kiến trúc](architecture.md) · [Backend/auth/events](backend-auth-events.md) · [Gallery](media-gallery.md)

## Mô hình quan hệ

```mermaid
erDiagram
  PERSON ||--o{ SPOUSE : husband_or_wife
  SPOUSE ||--o{ PARENT_CHILD : parent_pair
  PERSON ||--o{ PARENT_CHILD : child
  PERSON ||--o{ EVENT : source_person
  PERSON ||--o{ GALLERY : person_media
  SPOUSE ||--o{ GALLERY : spouse_media
  USER ||--o{ GUEST_CODE : admin_manages

  PERSON {
    ObjectId _id
    string cccd "unique"
    string name
    number gender "0 male, 1 female"
    date birth
    date death
    boolean isDead
    string avatar
    string address
    string desc
  }
  SPOUSE {
    ObjectId husband "ref Person"
    ObjectId wife "ref Person"
    number husbandOrder
    number wifeOrder
    date marriageDate
    date divorceDate
  }
  PARENT_CHILD {
    ObjectId parent "ref Spouse"
    ObjectId child "ref Person"
    boolean isAdopted
  }
  EVENT {
    string sourceType "death, birth, manual"
    ObjectId sourcePersonId
    string calendar "lunar, solar"
    number day
    number month
    boolean isLeapMonth
    boolean isActive
  }
  GALLERY {
    string url
    string publicId
    number bytes
    string format
    number width
    number height
    string folder
    boolean cloudinaryAvailable
    string type
    ObjectId personId
    ObjectId spouseId
    string description
    date eventDate
  }
  USER {
    string name
    string email
    string password
    string role
    string accountType
    boolean isActive
  }
  GUEST_CODE {
    string code "unique"
    date expiredAt
    string role
    boolean isActive
  }
```

`timestamps: true` được bật ở schema Person, Spouse, ParentChild, Event, User, GuestCode và Gallery.

## Quy tắc schema/validation

### Person

- `cccd` và `name` bắt buộc; `cccd` unique.
- `gender` bắt buộc, enum `0 | 1`.
- `birth`, `death`, `avatar`, `isDead`, `address`, `desc` tùy chọn; `isDead` mặc định false, ngày mặc định null.
- DTO chuyển chuỗi ngày thành `Date`; `UpdatePersonDto` là partial của DTO tạo.

### Spouse

- `husband`, `wife` bắt buộc, ObjectId reference tới Person.
- `husbandOrder`/`wifeOrder`, `marriageDate`, `divorceDate` tùy chọn.
- Service kiểm tra trùng order cho cùng người khi có order; không có unique DB index theo thứ tự.

### ParentChild

- `parent` là ObjectId Spouse, `child` là ObjectId Person; cả hai bắt buộc.
- `isAdopted` mặc định false.
- Chưa thấy unique index ngăn bản ghi con trùng trên cùng cặp.

### Event

- `sourceType`: `death | birth | manual`; `calendar`: `lunar | solar`.
- `day` trong 1..31, `month` trong 1..12; `isLeapMonth` mặc định false, `isActive` mặc định true.
- Partial unique index `{sourceType, sourcePersonId}` chỉ áp dụng khi `sourcePersonId` là ObjectId. Nó giới hạn một event sinh nhật và một event giỗ cho mỗi người, không giới hạn manual event.

### Global validation

`main.ts` và `server.ts` cấu hình `ValidationPipe` với `whitelist`, `forbidNonWhitelisted`, `transform` và `enableImplicitConversion`. DTO không khai báo field nào thì request chứa field đó bị từ chối.

## API

Tất cả đường dẫn bên dưới có prefix `/api/v1`. Các route Person/Spouse/ParentChild có controller-level JWT và RolesGuard; đọc yêu cầu JWT, ghi yêu cầu admin/editor. Route Event đặt guard ở từng method.

### Auth và guest codes

| Method | Path | Quyền | Chức năng |
|---|---|---|---|
| POST | `/auth/login` | Public | Đăng nhập bằng username/password. |
| POST | `/auth/login-guest` | Public | Đổi guest code lấy JWT. |
| POST | `/auth/guest-code` | Admin | Tạo code với duration, note và role view/edit. |
| GET | `/auth/guest-code` | Admin | Liệt kê code. |
| DELETE | `/auth/guest-code/:id` | Admin | Thu hồi code. |
| DELETE | `/auth/guest-code/:id/permanent` | Admin | Xóa vĩnh viễn record chỉ khi code đã bị thu hồi (`isActive=false`). |

### Users

| Method | Path | Quyền | Chức năng |
|---|---|---|---|
| POST/GET | `/user` | Admin | Tạo/liệt kê user. |
| GET/PATCH/DELETE | `/user/:id` | Admin | Đọc/sửa/xóa user. |

### People và quan hệ

| Method | Path | Quyền | Chức năng |
|---|---|---|---|
| POST/GET | `/person` | Editor/Admin ghi; JWT đọc | Tạo/liệt kê person. |
| GET/PATCH/DELETE | `/person/:id` | Editor/Admin ghi; JWT đọc | Chi tiết/sửa/xóa person. |
| GET | `/person/:id/generations/:generations` | JWT | Lấy cây theo số thế hệ; có implementation riêng backend. |
| POST/GET | `/spouse` | Editor/Admin ghi; JWT đọc | Tạo/liệt kê cặp vợ/chồng. |
| GET/PATCH/DELETE | `/spouse/:id` | Editor/Admin ghi; JWT đọc | Đọc/sửa/xóa quan hệ. |
| GET | `/spouse/person/:personId` | JWT | Các quan hệ của một người. |
| POST/GET | `/parent-child` | Editor/Admin ghi; JWT đọc | Tạo/liệt kê quan hệ cha mẹ-con. |
| GET/PATCH/DELETE | `/parent-child/:id` | Editor/Admin ghi; JWT đọc | Đọc/sửa/xóa một liên kết. |
| GET | `/parent-child/parent/:parentId` | JWT | Các con của Spouse record. |
| GET | `/parent-child/child/:childId` | JWT | Các quan hệ cha mẹ của person. |

### Events và gallery

Quyền/luồng Event ở [Backend/auth/events](backend-auth-events.md); quyền upload và giới hạn file ở [Gallery](media-gallery.md).

| Method | Path | Quyền | Chức năng |
|---|---|---|---|
| GET | `/event` | JWT | Danh sách sort theo occurrence sắp tới. |
| GET | `/event/notifications` | JWT | Event active trong cửa sổ thông báo giao diện. |
| POST | `/event` | Editor/Admin | Tạo manual event. |
| POST | `/event/sync-all` | Admin | Đồng bộ toàn bộ auto-event, dọn orphan. |
| POST | `/event/sync-person/:personId` | Editor/Admin | Đồng bộ event của một người. |
| POST | `/event/:id/resync` | Editor/Admin | Đồng bộ lại một auto-event. |
| PATCH/DELETE | `/event/:id` | Editor/Admin | Cập nhật/xóa Event. |
| GET | `/event/cron/daily-notify` | `CRON_SECRET` | Gửi digest Telegram; không dùng JWT. |
| POST | `/gallery/upload` | Editor/Admin | Upload multipart `file`, gắn metadata Cloudinary. |
| GET | `/gallery/person/:id` | JWT | Ảnh gắn với Person. |
| GET | `/gallery/spouse/:id` | JWT | Ảnh gắn với Spouse. |
| DELETE | `/gallery/:id` | Editor/Admin | Xóa Cloudinary object và metadata. |
| GET | `/gallery/admin/assets` | Admin | Danh sách ảnh IMAGE duy nhất theo `publicId`, cursor pagination, tìm kiếm/lọc/sắp xếp và metadata liên kết hồ sơ. |
| GET | `/gallery/admin/summary` | Admin | Tổng số và bytes của ảnh duy nhất đang được tham chiếu bởi Gallery; đồng bộ metadata cũ trước khi tính. |
| GET | `/gallery/admin/usage` | Admin | Usage API account Cloudinary (storage usage/limit/remaining, plan, credits); cache 5 phút, `?refresh=true` để bỏ cache. |
| POST | `/gallery/admin/assets/:id/optimize` | Admin | Tạo bản WebP tùy chọn resize; chỉ thay metadata Gallery/Person.avatar và xóa asset cũ nếu bản mới nhẹ hơn. |
| DELETE | `/gallery/admin/assets/:id` | Admin | Xóa asset Cloudinary và tất cả Gallery IMAGE records cùng public ID; gỡ avatar URL đang trỏ tới ảnh. |

`Gallery` bổ sung `bytes`, `format`, `width`, `height`, `folder` và `cloudinaryAvailable` để quản lý dung lượng. Metadata ảnh cũ được đồng bộ lười từ Cloudinary khi admin mở danh sách/tổng quan. Tổng website tính theo public ID duy nhất trong Gallery; Usage API là toàn account và có thể bao gồm tài nguyên ngoài website.

## Chuỗi mã nguồn

- Schema/DTO/controller/service đặt trong `backend/src/modules/<feature>/`.
- Prefix, CORS, Swagger và ValidationPipe được cấu hình trong [main.ts](../../backend/src/main.ts) và [server.ts](../../backend/src/server.ts); giữ hai bootstrap đồng bộ.
- Frontend gọi API qua [api.ts](../../frontend/src/services/api.ts), base URL tại [baseUrl.ts](../../frontend/src/services/baseUrl.ts).

