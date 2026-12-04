# Quy tắc nghiệp vụ và luồng người dùng

> Liên quan: [Tổng quan nghiệp vụ](overview.md) · [Mô hình dữ liệu/API](../technical/data-model-api.md) · [Backend/auth/events](../technical/backend-auth-events.md) · [Gallery](../technical/media-gallery.md)

## Vai trò và quyền thực tế

| Tác vụ | Chưa đăng nhập | `guest` | `user` | `editor` | `admin` |
|---|---:|---:|---:|---:|---:|
| Xem cây trang `/` | Có, bằng JSON tĩnh | Có, qua API | Có, qua API | Có, qua API | Có, qua API |
| Xem trang `/persons` | Bị chuyển `/login` | Có | Có | Có | Có |
| Đọc Person/Spouse/ParentChild API | Không | Có JWT | Có JWT | Có JWT | Có JWT |
| Tạo/sửa/xóa hồ sơ và quan hệ | Không | Không | Không | Có | Có |
| Tạo/sửa/xóa ảnh gallery | Không | Không | Không | Có | Có |
| Quản lý Event | Không | Chỉ đọc API | Chỉ đọc API | Tạo/sửa/xóa | Tạo/sửa/xóa |
| Đồng bộ toàn bộ auto-event | Không | Không | Không | Không | Có |
| Quản lý guest code / User | Không | Không | Không | Không | Có |

Quyền đọc trên API vẫn cần JWT; dữ liệu public được thực hiện bởi frontend bằng JSON tĩnh. Role `user` được xác thực nhưng không được gán quyền ghi trong các controller chính.

### Ghi chú theo code

- `GET /person`, `/spouse`, `/parent-child` nằm trong controller có `AuthGuard('jwt')`; không phải endpoint public.
- Dịch vụ frontend chuyển sang JSON tĩnh khi không có token. Việc có token được kiểm tra bằng cookie, không gọi endpoint `/me` để xác thực token trước.
- Sidebar ẩn `/persons` khi chưa đăng nhập; route `/persons` cũng tự chuyển sang `/login`.
- `/events` hiện nằm trong navigation công khai, nhưng `eventService` trả mảng rỗng khi chưa đăng nhập; backend event API yêu cầu JWT. Vì vậy “thấy trang” không đồng nghĩa “đọc lịch thật”.

## Quy tắc hồ sơ và quan hệ

1. `Person.cccd` là duy nhất trong collection. Tạo trùng hoặc cập nhật thành mã đang tồn tại bị từ chối.
2. `Person.gender` nhận `0 = MALE`, `1 = FEMALE`. Backend không tự suy ra giới tính từ trường `husband`/`wife`; hai tên này là vai trò trong bản ghi quan hệ.
3. `isDead` và `death` là hai trường riêng. Auto-event giỗ chỉ tồn tại khi cả `isDead === true` và `death` có giá trị.
4. Sinh nhật tự đồng bộ nếu có `birth`; không phụ thuộc `isDead`.
5. Mỗi ParentChild tham chiếu một Spouse record làm cặp cha mẹ. Muốn gắn một người con vào một cặp khác cần một ParentChild khác.
6. `isAdopted` ghi nhận quan hệ nuôi dưỡng; code render hiện vẫn duyệt đây như quan hệ con thông thường.
7. Root mặc định ở frontend là Person có `cccd === '0x00001'`; nếu không có sẽ dùng person đầu tiên. Backend schema không đánh dấu root riêng.
8. Một người có thể có nhiều Spouse. Sắp xếp trên cây ưu tiên order rồi ngày hôn phối; xem [thuật toán cây](../technical/frontend-and-tree.md#thứ-tự-hiển-thị).

## Luồng người dùng

### Khách chưa đăng nhập

1. Mở `/`.
2. `useFamilyData` gọi service; service thấy không có token và trả `persons.json`, `spouses.json`, `parent_children.json`.
3. Frontend populate quan hệ từ các JSON, dựng và render cây.
4. Khách có thể tìm/gói cây và mở thông tin chỉ dựa trên dữ liệu fixture; các thao tác ghi không hoạt động vì cần quyền.

### Guest dùng guest code

1. Admin tạo mã có thời hạn và role `view` hoặc `edit`.
2. Người nhận nhập mã ở `/guest-login`; backend kiểm tra mã đang active và chưa hết hạn.
3. Role `view` thành JWT `guest`; role `edit` thành JWT `editor`.
4. Next Route Handler lưu access JWT 15 phút và refresh token xoay vòng (tối đa 30 ngày) trong cookie HttpOnly; browser chỉ nhận thông tin user/role, không nhận token. Sau login, React Query cache được xóa để fetch dữ liệu thật qua BFF `/api/backend`.

### Admin quản lý guest code

- Hủy mã đặt `isActive=false`, giữ lại record để tra cứu.
- Admin có thể xóa vĩnh viễn record đã hủy trong modal quản lý mã khách. Backend chỉ xóa khi record vẫn ở trạng thái đã hủy; mã đang hoạt động bị từ chối.
- Xóa record không thu hồi JWT đã phát trước đó; JWT vẫn tuân theo thời hạn token hiện tại.

### Editor/admin cập nhật gia phả

1. Tạo hoặc sửa Person.
2. Backend kiểm tra DTO và CCCD; sau khi lưu gọi đồng bộ auto-event.
3. Tạo bản ghi Spouse cho hai Person.
4. Tạo ParentChild tham chiếu Spouse record và child Person.
5. Frontend refetch persons/spouses/parentChilds, tính lại cây.

### Sự kiện

- Khi Person được tạo/sửa: backend upsert/xóa sinh nhật và giỗ tương ứng.
- Người dùng tạo manual event: chọn calendar, day, month, optional leap month, title/description.
- Toggle `isActive` chỉ tắt thông báo; không xóa event.
- Xóa auto-event là xóa bản ghi; đồng bộ người/toàn bộ có thể tạo lại nếu Person vẫn thỏa điều kiện.
- Auto-event chỉ cho phép sửa `desc` và `isActive`; ngày/loại/tên do Person làm nguồn.

## Xóa và toàn vẹn dữ liệu

- Xóa Person qua `PersonService` sẽ xóa các Spouse liên quan, ParentChild liên quan theo vai trò child và các Event nguồn của Person. Khi xóa Spouse trong cascade, dịch vụ cũng xóa ParentChild trỏ tới Spouse đó.
- Xóa Spouse trực tiếp qua endpoint hiện chỉ xóa Spouse document, không gọi cascade xóa ParentChild. Đây là khác biệt hành vi có thể để lại ParentChild tham chiếu không còn Spouse; cân nhắc khi thay đổi nghiệp vụ.
- Chưa thấy cascade xóa Gallery ảnh theo Person/Spouse. Xóa hồ sơ không đảm bảo ảnh Cloudinary/metadata gallery bị dọn.
- Luồng xóa không dùng transaction MongoDB; một lỗi giữa các bước có thể để lại trạng thái xóa dở.

## Điểm cần giữ ổn định khi phát triển

- Không tạo con trực tiếp từ Person; ParentChild luôn trỏ tới cặp Spouse.
- Không thay fallback public JSON bằng API chưa xác thực nếu không có quyết định nghiệp vụ rõ ràng.
- Khi sửa ngày sinh/ngày mất, phải giữ đồng bộ sự kiện; khi sửa logic event, kiểm tra cả frontend bell, trang sự kiện và cron Telegram.
- Chi tiết endpoint/guard nằm trong [Mô hình dữ liệu và API](../technical/data-model-api.md); ranh giới frontend/backend nằm trong [Kiến trúc](../technical/architecture.md).

