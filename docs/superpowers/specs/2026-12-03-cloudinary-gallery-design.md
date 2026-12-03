# Cloudinary Gallery Management

> Ngày: 2026-12-03  
> Trạng thái: Thiết kế đã được người dùng đồng ý; chờ review spec trước khi lập plan  
> Phạm vi: Trang quản trị ảnh Cloudinary cho workspace gia phả

## Mục tiêu

Thêm trang `/gallery` để admin quản lý ảnh được lưu trong Cloudinary account, xem usage thực tế, tìm và duyệt ảnh theo dạng lưới/danh sách, xóa ảnh và giảm dung lượng bằng chuyển WebP/resize. Các thao tác thay đổi ảnh phải giữ đồng bộ URL đang lưu trong MongoDB và cho biết rõ ảnh nào đang được hồ sơ sử dụng.

## Quyết định đã chốt

| Vấn đề | Quyết định |
|---|---|
| Phạm vi danh sách | Liệt kê ảnh `resource_type=image` trong Cloudinary account, không chỉ các ảnh có Gallery document trong MongoDB. Phân trang ở backend theo cursor của Cloudinary. |
| Giao diện | Thêm `/gallery` vào sidebar dùng chung; chỉ hiện với admin. Có grid/list, tìm kiếm, lọc folder/format/linkage, sort dung lượng/ngày, preview và sao chép URL/public ID. |
| Quota | Đọc từ Cloudinary Usage API; hiển thị credits/storage usage và limit nếu API trả về. Không hardcode dung lượng Free. Hiển thị riêng tổng byte và số lượng ảnh của trang/kết quả đang lọc, không gọi đó là tổng usage account. |
| Xóa | Xóa asset Cloudinary trước; chỉ khi Cloudinary xác nhận thành công mới xóa Gallery metadata và bỏ avatar URL trùng khớp. UI hiển thị ảnh đang được tham chiếu trước khi xác nhận. |
| Tối ưu | Admin chọn WebP, quality và giới hạn chiều rộng/cao tùy chọn. Giữ nguyên tỷ lệ với crop limit. Tạo candidate tạm, so sánh bytes trước/sau, chỉ thay original cùng `public_id` nếu candidate nhỏ hơn. Dọn candidate sau thao tác. |
| Ghi đè | Mỗi lần tối ưu yêu cầu xác nhận rõ việc thay ảnh gốc. Nếu ảnh không nhỏ hơn, không ghi đè và báo kết quả. URL/metadata/avatar tham chiếu được cập nhật sau khi overwrite thành công. |
| Bảo mật | Cloudinary API key/secret chỉ dùng ở backend; mọi API quản trị yêu cầu JWT và role `admin`. Frontend route guard chỉ phục vụ UX; backend guard là kiểm soát có thẩm quyền. |
| Tính khả dụng | Nếu Usage API lỗi, phần thư viện vẫn tải và quota widget báo không đọc được. Nếu Cloudinary mutation lỗi, không thay đổi MongoDB. Trả lỗi có thông điệp hành động được; không trả credential hoặc URL bí mật. |

## Phương án kiến trúc

### Backend: Cloudinary Admin API và Gallery service

Mở rộng `CloudinaryService` thành lớp duy nhất gọi Cloudinary Admin API và upload API cho các thao tác account-level. Credential được lấy từ cấu hình Cloudinary backend hiện có. Không gửi thông tin xác thực xuống trình duyệt.

`GalleryService` kết hợp danh sách resource từ Cloudinary với metadata cục bộ:

1. Nhận các bộ lọc, `limit` và cursor opaque từ client.
2. Truy vấn Cloudinary Search API cho ảnh upload, sort theo `created_at` mới nhất trước. Áp dụng search/folder/format ở phía Cloudinary để cursor không bỏ sót kết quả.
3. Dùng public ID của trang hiện tại để đọc các Gallery document tương ứng, cùng các Person có avatar URL đang khớp URL asset. Trả thêm trạng thái `linked`, danh sách liên kết đã rút gọn và metadata nếu có.
4. Trả `nextCursor`, count trang hiện tại và tổng bytes trong trang. Tổng bytes này chỉ là thống kê của kết quả API hiện tại; không thay thế `usage.storage` vì usage Cloudinary còn có derived assets/backups.
5. Usage endpoint gọi Cloudinary Usage API, chuẩn hóa `storage`, `credits`, và các limit mà response thực tế cung cấp. Cache server-side ngắn (5 phút) để hạn chế gọi usage endpoint; hỗ trợ nút refresh.

API dự kiến (global prefix `/api/v1`):

| Method | Path | Chức năng |
|---|---|---|
| `GET` | `/gallery/admin/assets` | Danh sách ảnh Cloudinary phân trang; query `cursor`, `limit`, `q`, `folder`, `format`, `linked`, `sort`. |
| `GET` | `/gallery/admin/usage` | Usage/limits/credits từ Cloudinary Usage API. |
| `POST` | `/gallery/admin/assets/:publicId/optimize` | Tạo và so sánh candidate WebP, ghi đè nếu có lợi; nhận `maxWidth`, `maxHeight`, `quality`. |
| `DELETE` | `/gallery/admin/assets/:publicId` | Xóa asset Cloudinary và dọn metadata/avatar references tương ứng. |

Public ID có thể chứa dấu `/`; frontend cần encode path segment hoặc API nên nhận public ID trong query/body thay vì ghép segment chưa encode. Trước khi chốt controller signature, implementation plan sẽ chọn body/query an toàn để tránh route parsing sai.

### Xóa và đồng bộ tham chiếu

- Trước xác nhận, UI cho biết số Gallery records và avatar references tìm thấy cho asset.
- Backend gọi Cloudinary destroy với resource type/delivery type phù hợp.
- Nếu kết quả Cloudinary không phải `ok`/`not found`, không sửa database và trả lỗi.
- Khi xóa thành công hoặc asset đã không còn trên Cloudinary, xóa mọi Gallery document trùng `publicId`; unset `Person.avatar` khớp URL asset hoặc Gallery URL cũ để giao diện dùng avatar mặc định.
- Trả số document/person references đã dọn để giao diện xác nhận tác động.

### Tối ưu và thay ảnh gốc

1. Xác thực public ID tồn tại, là image upload và thuộc resource hợp lệ.
2. Dùng Cloudinary transformation `f_webp`, `q_auto:good`, cùng `c_limit` và kích thước tùy chọn để sinh candidate dưới public ID tạm trong cùng asset folder.
3. So sánh `bytes` của candidate với original. Candidate bằng/lớn hơn thì xóa candidate, giữ nguyên ảnh gốc và trả `unchanged`.
4. Candidate nhỏ hơn thì upload nội dung candidate đè lên cùng public ID, `overwrite: true`, `invalidate: true`; chỉ sau khi API xác nhận thành công mới cập nhật Gallery URL và các Person avatar URL trước đó.
5. Dọn asset tạm cả khi thành công lẫn khi có lỗi. Lỗi cleanup được ghi log phía server, response báo trạng thái partial nếu original đã được cập nhật.

Phải xác minh khả năng tạo candidate và upload đè bằng Cloudinary Node SDK hiện cài (`cloudinary@^2.8.0`) trước khi triển khai. Dùng input từ URL asset do Cloudinary trả về; không chấp nhận URL arbitrary từ người dùng, tránh SSRF. Giới hạn chiều rộng/cao và xử lý lỗi/timeout để phù hợp Vercel Functions.

### Frontend: route quản trị

- Tạo route App Router `/gallery` với component quản lý riêng; dùng shell/sidebar hiện có.
- Sidebar thêm mục “Thư viện ảnh” có biểu tượng phù hợp; chỉ render cho `isAdmin`.
- Page kiểm tra trạng thái auth/loading/role; user không phải admin được đưa về route an toàn hoặc hiển thị trạng thái không có quyền.
- Thanh tổng quan: dung lượng storage (đã dùng/limit nếu có), credits usage/limit nếu có, số ảnh và refresh usage.
- Thanh công cụ: search public ID/tên, folder, định dạng, liên kết hồ sơ; sort dung lượng/ngày; switch grid/list; nút xóa/tối ưu cho ảnh được chọn.
- Grid dùng thumbnail Cloudinary responsive, nền/theme shadcn. List dùng các cột preview, tên/public ID, format, kích thước px, dung lượng, ngày, tình trạng liên kết và actions.
- Preview/details cho một ảnh hiển thị URL, public ID, format, dimensions, bytes và hồ sơ tham chiếu. Các dialog dùng shadcn Dialog/AlertDialog.
- Bulk actions chỉ áp dụng các ảnh đã chọn trong trang đang xem, không ngầm chọn tất cả kết quả trên các trang. Xóa và overwrite cần confirm; trạng thái busy/partial/errors hiển thị theo từng asset.
- Tối ưu mặc định giữ nguyên ảnh gốc theo bước compare; gợi ý preset resize 1920, 1280, 800 px, cho phép chọn “chỉ đổi WebP” không giới hạn kích thước.

### Frontend service/types

Thêm methods typed trong gallery service cho list, usage, optimize, admin delete. Asset DTO chỉ chứa field cần dùng (`publicId`, `secureUrl`, `format`, `bytes`, `width`, `height`, `createdAt`, folder, linkage, local Gallery IDs). Cursor opaque không được diễn giải ở frontend. Giữ nguyên các hàm gallery upload/get-by-person/get-by-spouse/delete hiện dùng trong modal hồ sơ.

## Phạm vi dữ liệu và tương thích

- Không thay schema Gallery bắt buộc. Dữ liệu từ Cloudinary là nguồn danh sách; MongoDB chỉ bổ sung liên kết nghiệp vụ đã biết.
- Có thể tồn tại asset Cloudinary chưa có Gallery document. Chúng vẫn được liệt kê, tối ưu hoặc xóa; linkage sẽ rỗng.
- Ảnh có avatar URL không chuẩn hóa/khác URL canonical có thể không nhận diện được liên kết tự động. Backend chỉ dọn references khớp asset URL hoặc Gallery URL đã biết và trả thống kê đã dọn.
- Giao diện avatar hiện có fallback mặc định khi `Person.avatar` rỗng; xóa ảnh sẽ unset avatar để kích hoạt fallback.
- Upload modal và route gallery dùng chung Cloudinary asset store, không đổi API upload hiện có.
- CORS/ValidationPipe/Swagger/global prefix không đổi; không cần thay secrets nếu ba biến Cloudinary hiện có đã cấu hình trên Vercel.

## Lỗi và tính nhất quán

- Usage API timeout/limit: vẫn tải assets, hiển thị quota không khả dụng, có retry thủ công.
- Cloudinary list lỗi: giữ query state, hiển thị retry; không render dữ liệu giả.
- Delete fail: giữ Mongo references nguyên trạng.
- Delete Cloudinary thành công nhưng dọn Mongo thất bại: trả partial result có `cloudinaryDeleted: true`, ghi log public ID và các thao tác cleanup thất bại; UI hướng dẫn refresh/retry cleanup thay vì nói xóa chưa xảy ra.
- Optimize fail trước overwrite: giữ original; cleanup candidate best-effort.
- Optimize thành công nhưng cleanup candidate hoặc Mongo sync lỗi: phản hồi partial với URL mới/public ID, ghi log; admin có thể retry đồng bộ metadata.
- Chống cập nhật song song cùng public ID ở request service bằng giới hạn concurrency theo request; không cho hai thao tác tối ưu/xóa đồng thời trong một process.

## Bảo mật và vận hành

- Mọi endpoint admin yêu cầu JWT `admin`, gồm endpoint GET; quyền editor không đủ.
- Validate `limit` (1–100), cursor, max dimensions (1–6000 px), quality preset/value trong miền được hỗ trợ, folder/format/search length; không nhận raw Cloudinary expression từ client.
- Không đưa API secret vào NEXT_PUBLIC env, response, log, hoặc frontend bundle.
- Bulk mutation giới hạn concurrency (đề xuất tối đa 2 asset đồng thời) và trả kết quả riêng mỗi asset; tránh quá tải function hoặc Cloudinary API.
- Usage cache TTL 5 phút; asset list theo pagination và không cache mutation response.
- Không tự kích hoạt frontend build/deploy trong task; người dùng đã yêu cầu trước đây không build frontend nếu chưa cho phép.

## Xác minh chấp nhận

- Admin mở `/gallery`, thấy menu, quota từ Usage API và ảnh account phân trang; guest/editor không xem được admin API.
- Grid/list, search/filter/sort, preview, copy URL/public ID và chuyển trang hoạt động.
- Ảnh có và không có Gallery record đều hiện đúng; linkage hiển thị cho profile/avatar có thể nhận diện.
- Xóa asset không còn trên Cloudinary và MongoDB references đã biết được dọn; ảnh không link không làm hỏng hồ sơ khác.
- Optimize tạo candidate, không overwrite khi candidate không nhỏ hơn; overwrite khi nhỏ hơn; Gallery URL và Person avatar URL được đồng bộ; cleanup candidate chạy cả đường lỗi.
- Usage endpoint failure không làm hỏng danh sách; mutation failure giữ nhất quán best effort và hiển thị kết quả chính xác.
- Không chạy frontend build hoặc test suite trừ khi người dùng yêu cầu; có thể chạy kiểm tra tĩnh phù hợp và backend build để kiểm tra compilation.

## Ngoài phạm vi

- Thay đổi chính sách Cloudinary plan/billing hoặc hardcode quota Free.
- Quản lý video, folders/assets rename/tagging hàng loạt, tải ZIP.
- Khôi phục bản gốc sau khi overwrite; Cloudinary backup/restore là quy trình riêng và không được giả định đang bật.
- Di chuyển asset sang storage provider khác.

## Tài liệu liên quan

- [Kiến trúc hệ thống](../../technical/architecture.md)
- [Data model và API](../../technical/data-model-api.md)
- [Media gallery hiện tại](../../technical/media-gallery.md)
- [Deployment và vận hành](../../technical/operations-deployment.md)
- [Cloudinary Admin API](https://cloudinary.com/documentation/admin_api)
- [Cloudinary billing and plans](https://cloudinary.com/documentation/billing_and_plans)
- [Thay thế ảnh gốc bằng ảnh đã transform](https://cloudinary.com/documentation/ts_dam_how_can_i_delete_or_modify_the_original_image_uploaded)
