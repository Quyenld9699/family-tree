# Backend, xác thực và hệ thống sự kiện

> Liên quan: [Kiến trúc](architecture.md) · [API/schema](data-model-api.md) · [Quy tắc nghiệp vụ](../business/rules-and-flows.md) · [Vận hành](operations-deployment.md)

## Backend modules

`AppModule` ghép các feature module: User, Auth, Person, Spouse, ParentChild, Gallery, Cloudinary, Event. `ConfigModule` là global; `MongooseModule` kết nối bằng `MONGODB_URI`.

| Module | Trách nhiệm |
|---|---|
| `auth` | Login thường/guest, JWT strategy, guest code. |
| `user` | CRUD user, chỉ admin. |
| `person` | CRUD hồ sơ, cascade một phần, gọi đồng bộ Event khi tạo/sửa/xóa. |
| `spouse` | CRUD quan hệ vợ/chồng, tra quan hệ theo Person. |
| `parent-child` | CRUD liên kết con với Spouse record. |
| `gallery` + `cloudinary` | Upload/delete binary trên Cloudinary và metadata MongoDB. |
| `event` | CRUD lịch, đồng bộ auto-event, occurrence/notifications và Telegram. |

## Xác thực và phân quyền

### Login/JWT

- `POST /auth/login` kiểm tra admin tĩnh qua `ADMIN_PASSWORD` hoặc User trong MongoDB qua bcrypt.
- `POST /auth/login-guest` tìm code `isActive`, so sánh expiry; `role: edit` đổi thành `editor`, mọi giá trị khác thành `guest`.
- Access token ký bằng **`JWT_SECRET_KEY`** với tuổi thọ 15 phút. Refresh token ngẫu nhiên được hash trong MongoDB, xoay vòng mỗi lần refresh; session tối đa 30 ngày hoặc đến hạn guest code.
- Payload access JWT có `username`, `sub`, `role`, `sid`; JWT strategy kiểm tra chữ ký/expiry và xác thực `sid` còn hoạt động trong MongoDB cho mỗi request được bảo vệ.
- Next Route Handler giữ access (`family_tree_access`) và refresh (`family_tree_refresh`) trong cookie HttpOnly. Browser gọi BFF cùng origin `/api/backend/*`; Next gắn Bearer header khi chuyển tiếp request sang NestJS.
- `src/proxy.ts` chỉ thực hiện optimistic redirect theo hiện diện cookie cho `/persons` và `/gallery`; không thay thế kiểm tra session/role của backend.

### Guard

- Các controller Person/Spouse/ParentChild có JWT guard ở class; controller User cũng có JWT + `RolesGuard` + role ADMIN ở class.
- `RolesGuard` đọc metadata từ `@Roles`. Không có metadata role thì chỉ cần qua JWT guard; có metadata thì request user phải khớp ít nhất một role.
- Event và Gallery áp guard theo method/controller như mô tả trong [bảng API](data-model-api.md).
- `UserRoles.USER` tồn tại trong enum/schema nhưng không có quyền ghi trong các endpoint gia phả hiện tại.

### Guest code

- Admin tạo mã có `duration` ngày, note và role `view`/`edit`; có list và revoke (đặt inactive).
- Code hiện sinh bằng `Math.random().toString(36)...`, không dùng CSPRNG. Khi thay đổi tính năng này, cân nhắc dùng `crypto.randomBytes` và giới hạn rate.
- Backend kiểm tra expired khi login; không tự thấy job dọn code trong source hiện tại.

### Ranh giới bảo mật cần hiểu

- `AuthContext` giữ user/role trong state để hiển thị UI; Proxy chỉ giúp điều hướng sớm. Đây không thay thế xác thực backend.
- Browser không được đọc token. Các API đi qua BFF; NestJS từ chối token hết hạn, bị thu hồi hoặc sai role. Client refresh cookie và retry request một lần khi gặp 401.
- `ADMIN_PASSWORD`, `JWT_SECRET_KEY`, credential database/Cloudinary/Telegram không được ghi vào repo docs hoặc log.
- Cookie phiên dùng `HttpOnly`, `Secure` ở production, `SameSite=Lax`, `Path=/`; BFF kiểm tra Origin/Referer ở các request thay đổi dữ liệu để giảm rủi ro CSRF.

## Tạo và cập nhật auto-event

`PersonService.create/update` gọi `EventService.syncPersonEvents` sau khi persist Person.

### Sinh nhật

- Có `birth` → upsert event `sourceType=birth`, `calendar=solar`, ngày/tháng dương từ birth, title `Sinh nhật {name}`.
- Không có birth → xóa event sinh nhật auto của người đó.

### Giỗ

- Chỉ khi `isDead && death` → đổi ngày mất dương sang ngày/tháng âm bằng `solarToLunarParts`, rồi upsert `sourceType=death`, `calendar=lunar`.
- Title hiện là `Giỗ ông|bà {name} ({day}/{month}[ nhuận])`, honorific căn cứ gender.
- Nếu mất điều kiện `isDead` hoặc `death`, event giỗ auto bị xóa.

`$setOnInsert: {isActive: true}` giữ trạng thái thông báo cũ khi event được đồng bộ lại. Unique partial index giúp upsert một event mỗi loại/person. `syncAll` duyệt persons, đồng bộ rồi dọn auto-event mồ côi; không đụng manual event.

## Tính ngày occurrence và nhắc

- Event lưu rule ngày/tháng, không lưu occurrence cho từng năm.
- Solar: dùng ngày/tháng trong năm hiện tại, nếu đã qua thì sang năm sau.
- Lunar: đổi lịch âm sang dương bằng `lunar-javascript`; tháng nhuận mã hóa qua tháng âm âm (negative month). Lỗi chuyển đổi trả `null`.
- `GET /event` thêm `nextOccurrence` rồi sort từ gần tới xa.
- `GET /event/notifications` lọc event active có occurrence trong 0..30 ngày, sort theo `daysUntil`; đây là cửa sổ giao diện, không phải bộ ngày gửi Telegram.
- Trigger Telegram trong code hiện tại: `ONE_MONTH`, `ONE_WEEK`, `WEEK_START`, `ONE_DAY`, `DAY_OF`. Cả nhiều trigger trùng cùng ngày có thể cùng hiện.
- `runDailyNotify` lấy event active, tính trigger ngày hôm nay, ghép block và chia tin nhắn tối đa 4000 ký tự; thiếu Telegram env thì log warning và trả sent=0.

Không dùng bản design cũ làm chuẩn trigger: [EventService](../../backend/src/modules/event/event.service.ts) và [eventOccurrence.ts](../../backend/src/modules/event/utils/eventOccurrence.ts) hiện là nguồn đúng.

## Cron Telegram

- `backend/vercel.json`: `GET /api/v1/event/cron/daily-notify`, `0 0 * * *`.
- Endpoint xác thực `Authorization: Bearer <CRON_SECRET>`; không dùng JWT.
- 00:00 UTC tương ứng 07:00 giờ Việt Nam nếu UTC được dùng làm lịch thực thi.
- `TelegramService` gọi Bot API `sendMessage`, `parse_mode: HTML`, gửi từng chunk tuần tự.
- Biến cần có: `CRON_SECRET`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.

## Đường dẫn code

- [Event controller](../../backend/src/modules/event/event.controller.ts)
- [Event service](../../backend/src/modules/event/event.service.ts)
- [Occurrence utilities](../../backend/src/modules/event/utils/eventOccurrence.ts)
- [Lunar conversion](../../backend/src/modules/event/utils/lunarParts.ts)
- [Telegram service](../../backend/src/modules/event/telegram.service.ts)
- [JWT strategy](../../backend/src/modules/auth/jwt.strategy.ts)
- [Role guard](../../backend/src/common/guards/roles.guard.ts)

