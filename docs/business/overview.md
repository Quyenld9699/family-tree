# Tổng quan nghiệp vụ

> Liên quan: [Quy tắc và luồng người dùng](rules-and-flows.md) · [Kiến trúc](../technical/architecture.md) · [Mô hình dữ liệu/API](../technical/data-model-api.md)

## Mục đích sản phẩm

Family Tree lưu trữ hồ sơ thành viên của một dòng họ, mô hình hóa quan hệ vợ/chồng và cha mẹ/con, rồi trực quan hóa các thế hệ thành cây tương tác. Hệ thống bổ sung lịch sự kiện gia đình (sinh nhật, giỗ và sự kiện thủ công), nhắc trên giao diện và gửi digest qua Telegram.

Ứng dụng được tách thành frontend Next.js và backend NestJS. MongoDB lưu dữ liệu nghiệp vụ; Cloudinary lưu tệp ảnh; cả frontend và backend đang được vận hành trên Vercel theo cấu hình dự án. Chi tiết nằm ở [Tổng quan kiến trúc](../technical/architecture.md) và [Vận hành](../technical/operations-deployment.md).

## Người dùng và nhu cầu

| Người dùng | Nhu cầu chính | Hành vi hiện có |
|---|---|---|
| Khách chưa đăng nhập | Xem bản cây công khai | Trang `/` dùng dữ liệu JSON tĩnh trong frontend; không đọc trực tiếp collection qua API. |
| Guest | Xem dữ liệu thật bằng mã truy cập có hạn | Đăng nhập nhận JWT; endpoint đọc yêu cầu JWT. Vai trò guest chỉ đọc. |
| Editor | Cập nhật hồ sơ và nội dung gia đình | Có thể tạo/sửa/xóa hồ sơ, quan hệ, ảnh và sự kiện theo guard backend. |
| Admin | Quản trị dữ liệu và quyền truy cập | Có quyền editor, quản lý mã khách, người dùng và đồng bộ toàn bộ auto-event. |

Tên role trong code là `admin`, `editor`, `guest`, `user`; `user` là role mặc định của schema User, không tương đương guest. Xem [mô hình quyền](rules-and-flows.md#vai-trò-và-quyền-thực-tế).

## Phạm vi chức năng

### Gia phả

- Lưu hồ sơ người: mã CCCD nội bộ/định danh, tên, giới tính, ngày sinh/ngày mất, trạng thái mất, ảnh, địa chỉ và mô tả.
- Lưu quan hệ vợ/chồng thành từng bản ghi riêng; mỗi người có thể có nhiều quan hệ.
- Mỗi quan hệ cha mẹ/con trỏ tới một bản ghi Spouse làm cặp cha mẹ, và một Person làm con. Có cờ `isAdopted`.
- Hiển thị thế hệ từ trên xuống; tìm một người làm gốc và giới hạn số thế hệ cần xem.

### Sự kiện

- Tự đồng bộ sinh nhật dương lịch và ngày giỗ âm lịch từ hồ sơ Person.
- Cho phép tạo sự kiện thủ công theo lịch âm hoặc dương.
- Cho phép bật/tắt thông báo, xóa sự kiện, đồng bộ lại auto-event; admin có thể đồng bộ toàn bộ.
- Hiển thị sự kiện gần tới trong chuông khi đã đăng nhập; cron gửi digest Telegram vào các mốc đã cấu hình.

### Ảnh

- Ảnh được gửi tới backend, upload lên Cloudinary, sau đó URL/public ID được lưu trong MongoDB.
- Ảnh có thể gắn với Person hoặc Spouse; ảnh có thể được đặt làm avatar Person.
- Backend route upload chỉ cho admin/editor.

## Thuật ngữ miền

| Thuật ngữ | Nghĩa trong ứng dụng |
|---|---|
| Person | Hồ sơ một thành viên. |
| Spouse / quan hệ hôn phối | Bản ghi liên kết một `husband` với một `wife`; lưu thứ tự hôn phối và ngày kết hôn/ly hôn tùy chọn. |
| ParentChild | Quan hệ một cặp Spouse làm cha mẹ với một Person làm con. |
| Thế hệ | Lớp trong cây bắt đầu từ root; được tính bằng BFS theo quan hệ con. |
| Auto-event | Event `death` hoặc `birth` có `sourcePersonId`; dữ liệu lấy từ Person. |
| Manual event | Event `manual`, không gắn nguồn Person; người dùng nhập lịch lặp hàng năm. |
| CCCD gốc | Quy ước frontend tìm root mặc định bằng `cccd === '0x00001'`; schema không ép buộc mã này. |

## Ngoài phạm vi đã thấy trong code

- Không có luồng tự đăng ký công khai; User CRUD chỉ dành cho admin.
- Không có chỉnh sửa cây bằng kéo-thả; layout được tính tự động.
- Chưa thấy mô hình event instance theo từng năm, RSVP, lịch sử gửi Telegram hoặc thông báo cá nhân theo tài khoản.
- Không coi dữ liệu JSON public là bản sao tự đồng bộ của MongoDB; đó là fixture tĩnh cần quản lý riêng.

## Liên kết theo chủ đề

- Quy tắc dữ liệu và luồng thao tác: [Quy tắc và luồng người dùng](rules-and-flows.md)
- Mô hình/endpoint cụ thể: [Mô hình dữ liệu và API](../technical/data-model-api.md)
- Tính thế hệ và tọa độ: [Frontend và thuật toán cây](../technical/frontend-and-tree.md)
- Auto-event, thông báo và quyền: [Backend, xác thực và sự kiện](../technical/backend-auth-events.md)

