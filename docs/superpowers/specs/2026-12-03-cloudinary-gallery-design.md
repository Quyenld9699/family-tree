# Cloudinary Gallery Management

> Ngày: 2026-12-03  
> Trạng thái: Thiết kế đã được người dùng đồng ý; chờ review spec trước khi lập plan  
> Phạm vi: Trang quản trị ảnh Cloudinary cho workspace gia phả

## Mục tiêu

Thêm trang `/gallery` để admin quản lý ảnh được lưu trong Cloudinary account, xem usage thực tế, tìm và duyệt ảnh theo dạng lưới/danh sách, xóa ảnh và giảm dung lượng bằng chuyển WebP/resize. Các thao tác thay đổi ảnh phải giữ đồng bộ URL đang lưu trong MongoDB và cho biết rõ ảnh nào đang được hồ sơ sử dụng.

## Quyết định đã chốt

| Vấn đề | Quyết định |
|---|---|
| Phạm vi danh sách | Chỉ liệt kê ảnh có Gallery document trong MongoDB với `type=IMAGE`. Asset Cloudinary rời không xuất hiện. Phân trang theo MongoDB. |
| Giao diện | Thêm `/gallery` vào sidebar dùng chung; chỉ hiện với admin. Có grid/list, tìm kiếm, lọc folder/linkage, sort dung lượng/ngày, preview và sao chép URL/public ID. |
| Tổng dung lượng website | Tổng bytes của các ảnh duyệt được trong Gallery collection, khử trùng lặp theo public ID và không chỉ tính trang đang xem. |
| Dung lượng còn trống | Lấy storage usage và limit toàn Cloudinary account từ Usage API, tính `max(0, limit - usage)`; hiển thị riêng tổng website và phần còn trống của account. Account usage có thể gồm asset ngoài website, derived images và backups; nếu API không trả storage limit thì báo limit chưa khả dụng, không suy diễn từ credits. |
| Xóa | Xóa asset Cloudinary trước; chỉ khi Cloudinary xác nhận thành công mới xóa Gallery metadata và bỏ avatar URL trùng khớp. UI hiển thị ảnh/hồ sơ đang được tham chiếu trước khi xác nhận. |
| Tối ưu | Admin chọn WebP, quality và giới hạn chiều rộng/cao tùy chọn. Giữ nguyên tỷ lệ với crop limit. Tạo asset mới với public ID mới, so sánh bytes trước/sau; nếu nhỏ hơn thì thay metadata sang ảnh mới rồi xóa ảnh cũ trên Cloudinary. |
| Thay ảnh | Mỗi lần tối ưu yêu cầu xác nhận ảnh cũ sẽ bị xóa sau khi thay thành công. Nếu ảnh mới không nhỏ hơn, giữ nguyên ảnh và metadata cũ. Chuyển Gallery URL/public ID và Person avatar references sang ảnh mới. |
| Bảo mật | Cloudinary API key/secret chỉ dùng ở backend; mọi API quản trị yêu cầu JWT và role `admin`. Frontend route guard chỉ phục vụ UX; backend guard là kiểm soát có thẩm quyền. |
| Tính khả dụng | Nếu Usage API lỗi, phần thư viện vẫn tải và quota widget báo không đọc được. Nếu Cloudinary mutation lỗi, không thay đổi MongoDB. Trả lỗi có thông điệp hành động được; không trả credential hoặc URL bí mật. |

## Phương án kiến trúc

### Backend: Cloudinary Admin API và Gallery service

Mở rộng `CloudinaryService` thành lớp duy nhất gọi Cloudinary Admin API và upload API cho các thao tác account-level. Credential được lấy từ cấu hình Cloudinary backend hiện có. Không gửi thông tin xác thực xuống trình duyệt.

`GalleryService` lấy danh sách nghiệp vụ từ MongoDB Gallery. Cloudinary là nơi lưu file và cung cấp metadata asset cùng usage:

1. Nhận bộ lọc, `limit` và cursor opaque từ client.
2. Truy vấn MongoDB Gallery theo `type=IMAGE`, gộp các record trùng `publicId` thành một ảnh; lọc public ID/mô tả, folder theo public ID prefix và linkage; sort/paginate ổn định.
3. Bổ sung bytes, format, dimensions, secure URL và ngày tạo từ Cloudinary cho các public ID của Gallery records. Lưu metadata đó vào Gallery để tính tổng nhanh và tránh gọi Cloudinary mỗi lần hiển thị.
4. Trả danh sách ảnh distinct theo public ID cùng tổng số ảnh và tổng bytes toàn Gallery image collection. Summary backfill metadata còn thiếu theo batch từ Cloudinary; asset đã mất trên Cloudinary được đánh dấu unavailable và không tính bytes.
5. Usage endpoint gọi Cloudinary Usage API, chuẩn hóa `storage.usage`, `storage.limit`, `storage.remaining` (`limit - usage`) và credits nếu response cung cấp. Cache server-side 5 phút, có nút refresh.

API dự kiến (global prefix `/api/v1`):

| Method | Path | Chức năng |
|---|---|---|
| `GET` | `/gallery/admin/assets` | Danh sách Gallery images phân trang; query `cursor`, `limit`, `q`, `folder`, `linked`, `sort`. |
| `GET` | `/gallery/admin/summary` | Tổng số ảnh distinct và bytes toàn bộ Gallery image collection. |
| `GET` | `/gallery/admin/usage` | Storage usage/limit/remaining và credits từ Cloudinary Usage API. |
| `POST` | `/gallery/admin/assets/:id/optimize` | Tạo asset WebP mới, so sánh bytes, chuyển metadata và xóa asset cũ nếu có lợi; nhận `maxWidth`, `maxHeight`, `quality`. |
| `DELETE` | `/gallery/admin/assets/:id` | Xóa asset Cloudinary và dọn Gallery/avatar references tương ứng. |

Public ID có thể chứa dấu `/`; các mutation nhận Gallery document ID thay vì public ID trong URL. Backend lấy public ID từ document đã xác thực để tránh lỗi path parsing và không cho client thao túng asset ngoài Gallery.

### Xóa và đồng bộ tham chiếu

- Trước xác nhận, UI cho biết số Gallery records và avatar references tìm thấy cho asset.
- Backend gọi Cloudinary destroy với resource type/delivery type phù hợp.
- Nếu kết quả Cloudinary không phải `ok`/`not found`, không sửa database và trả lỗi.
- Khi xóa thành công hoặc asset đã không còn trên Cloudinary, xóa mọi Gallery document trùng `publicId`; unset `Person.avatar` khớp URL asset hoặc Gallery URL cũ để giao diện dùng avatar mặc định.
- Trả số document/person references đã dọn để giao diện xác nhận tác động.

### Tối ưu và thay ảnh gốc

1. Xác thực Gallery document tồn tại, có `type=IMAGE`, và asset Cloudinary hiện còn tồn tại.
2. Sinh candidate WebP bằng transformation `f_webp`, `q_auto:good`, `c_limit` và kích thước tùy chọn; candidate có public ID mới trong cùng folder.
3. Nếu candidate không nhỏ hơn original, xóa candidate, giữ nguyên ảnh và metadata cũ, trả `unchanged`.
4. Nếu candidate nhỏ hơn, cập nhật URL/public ID và metadata bytes/format/dimensions cho mọi Gallery document dùng asset cũ; cập nhật Person avatar references đã biết sang URL mới.
5. Chỉ sau khi MongoDB cập nhật thành công mới xóa asset cũ trên Cloudinary. Nếu xóa ảnh cũ lỗi, metadata tiếp tục trỏ ảnh mới và response báo partial để admin biết asset cũ còn lại.
6. Nếu cập nhật MongoDB thất bại, giữ references cũ và xóa candidate best-effort; nếu dọn candidate lỗi, trả public ID orphan để xử lý.

Phải xác minh cách tạo candidate bằng Cloudinary Node SDK hiện cài (`cloudinary@^2.8.0`) trước khi triển khai. Dùng public ID/secure URL lấy từ Gallery record và Cloudinary; không nhận URL arbitrary từ người dùng, tránh SSRF. Giới hạn kích thước và xử lý timeout phù hợp Vercel Functions.

### Frontend: route quản trị

- Tạo route App Router `/gallery` với component quản lý riêng; dùng shell/sidebar hiện có.
- Sidebar thêm mục “Thư viện ảnh” có biểu tượng phù hợp; chỉ render cho `isAdmin`.
- Page kiểm tra trạng thái auth/loading/role; user không phải admin được đưa về route an toàn hoặc hiển thị trạng thái không có quyền.
- Thanh tổng quan: số ảnh distinct và tổng dung lượng website từ Gallery collection; storage đã dùng/còn trống của Cloudinary account; credits usage/limit nếu có; nút refresh usage.
- Thanh công cụ: search public ID/mô tả, folder, liên kết hồ sơ; sort dung lượng/ngày; switch grid/list; nút xóa/tối ưu cho ảnh được chọn.
- Grid dùng thumbnail Cloudinary responsive, nền/theme shadcn. List dùng các cột preview, tên/public ID, format, kích thước px, dung lượng, ngày, tình trạng liên kết và actions.
- Với asset WebP/Cloudinary, tránh chạy qua Next.js Image Optimization mặc định. Thumbnail dùng URL Cloudinary có transformation resize phù hợp kích thước hiển thị và `<Image unoptimized>`; preview ảnh gốc dùng URL hiện tại với `<Image unoptimized>`. Không thêm transform chất lượng lặp ở cả Next và Cloudinary.
- Preview/details cho một ảnh hiển thị URL, public ID, format, dimensions, bytes và hồ sơ tham chiếu. Các dialog dùng shadcn Dialog/AlertDialog.
- Bulk actions chỉ áp dụng các ảnh đã chọn trong trang đang xem, không ngầm chọn tất cả kết quả trên các trang. Xóa và thay ảnh cần confirm; trạng thái busy/partial/errors hiển thị theo từng asset.
- Tối ưu mặc định giữ nguyên ảnh gốc theo bước compare; gợi ý preset resize 1920, 1280, 800 px, cho phép chọn “chỉ đổi WebP” không giới hạn kích thước.

### Frontend service/types

Thêm methods typed trong gallery service cho list, usage, optimize, admin delete. Asset DTO chỉ chứa field cần dùng (`publicId`, `secureUrl`, `format`, `bytes`, `width`, `height`, `createdAt`, folder, linkage, local Gallery IDs). Cursor opaque không được diễn giải ở frontend. Giữ nguyên các hàm gallery upload/get-by-person/get-by-spouse/delete hiện dùng trong modal hồ sơ.

### Cloudinary images và Next.js Image

- Mọi Cloudinary asset WebP hiển thị ở `/gallery` phải bypass Next image optimizer với prop `unoptimized`.
- Thumbnail tạo URL resize/quality/format ở Cloudinary theo kích thước card/list; dùng `f_auto` cho delivery nếu hợp lệ với asset, nhưng không đồng thời bật optimizer của Next.
- Preview ảnh gốc không thêm transformation chất lượng; giữ `unoptimized` để browser nhận trực tiếp từ Cloudinary.
- Dùng helper URL hiện có nếu repo đã có; nếu chưa, thêm helper nhỏ để xây URL Cloudinary từ cloud name, public ID và transformation đã validate. Không tự nối lại transformation nhiều lớp.

## Phạm vi dữ liệu và tương thích

- Nguồn danh sách là Gallery collection; bổ sung các trường metadata Cloudinary tùy chọn (bytes, format, width, height, folder, asset availability) để tổng dung lượng và sort/filter không cần gọi từng asset lặp lại. Các trường này không bắt buộc với luồng upload cũ.
- Asset Cloudinary không có Gallery document không xuất hiện và không thao tác được trong trang này.
- Ảnh có avatar URL không chuẩn hóa/khác URL canonical có thể không nhận diện được liên kết tự động. Backend chỉ dọn references khớp asset URL hoặc Gallery URL đã biết và trả thống kê đã dọn.
- Giao diện avatar hiện có fallback mặc định khi `Person.avatar` rỗng; xóa ảnh sẽ unset avatar để kích hoạt fallback.
- Upload modal và route gallery dùng chung Cloudinary asset store, không đổi API upload hiện có.
- CORS/ValidationPipe/Swagger/global prefix không đổi; không cần thay secrets nếu ba biến Cloudinary hiện có đã cấu hình trên Vercel.

## Lỗi và tính nhất quán

- Usage API timeout/limit: vẫn tải assets, hiển thị quota không khả dụng, có retry thủ công.
- Cloudinary list lỗi: giữ query state, hiển thị retry; không render dữ liệu giả.
- Delete fail: giữ Mongo references nguyên trạng.
- Delete Cloudinary thành công nhưng dọn Mongo thất bại: trả partial result có `cloudinaryDeleted: true`, ghi log public ID và các thao tác cleanup thất bại; UI hướng dẫn refresh/retry cleanup thay vì nói xóa chưa xảy ra.
- Optimize fail trước khi cập nhật Gallery: giữ asset/metadata cũ; cleanup candidate best-effort.
- MongoDB cập nhật thành công nhưng xóa asset cũ lỗi: trả partial với URL/public ID mới và old public ID để admin có thể dọn lại.
- MongoDB cập nhật thất bại sau khi tạo candidate: giữ asset/metadata cũ và xóa candidate best-effort.
- Chống cập nhật song song cùng public ID ở request service bằng giới hạn concurrency theo request; không cho hai thao tác tối ưu/xóa đồng thời trong một process.

## Bảo mật và vận hành

- Mọi endpoint admin yêu cầu JWT `admin`, gồm endpoint GET; quyền editor không đủ.
- Validate `limit` (1–100), cursor, max dimensions (1–6000 px), quality preset/value trong miền được hỗ trợ, folder/format/search length; không nhận raw Cloudinary expression từ client.
- Không đưa API secret vào NEXT_PUBLIC env, response, log, hoặc frontend bundle.
- Bulk mutation giới hạn concurrency (đề xuất tối đa 2 asset đồng thời) và trả kết quả riêng mỗi asset; tránh quá tải function hoặc Cloudinary API.
- Usage cache TTL 5 phút; asset list theo pagination và không cache mutation response.
- Không tự kích hoạt frontend build/deploy trong task; người dùng đã yêu cầu trước đây không build frontend nếu chưa cho phép.

## Xác minh chấp nhận

- Admin mở `/gallery`, thấy menu và danh sách ảnh Gallery phân trang; guest/editor không xem được admin API.
- Grid/list, search/filter/sort, preview, copy URL/public ID và chuyển trang hoạt động.
- Tổng bytes website khớp bytes các public ID distinct được tham chiếu bởi Gallery image records; dung lượng còn trống bằng `max(0, limit - usage)` account khi Usage API trả limit.
- Ảnh Cloudinary không có Gallery record không xuất hiện; linkage hiển thị cho profile/avatar có thể nhận diện.
- Xóa asset dọn Gallery/Person references đã biết.
- Optimize tạo ảnh với public ID mới; giữ ảnh cũ khi candidate không nhỏ hơn; khi nhỏ hơn, đồng bộ Gallery metadata và Person avatar trước khi xóa ảnh cũ.
- WebP thumbnail không đi qua Next optimizer; Cloudinary chỉ áp transformation kích thước/delivery một lần cho request.
- Usage endpoint failure không làm hỏng danh sách; mutation failure giữ nhất quán best effort và hiển thị kết quả chính xác.
- Không chạy frontend build hoặc test suite trừ khi người dùng yêu cầu; có thể chạy kiểm tra tĩnh phù hợp và backend build để kiểm tra compilation.

## Ngoài phạm vi

- Thay đổi chính sách Cloudinary plan/billing hoặc hardcode quota Free.
- Quản lý video, asset không có Gallery document, folders/assets rename/tagging hàng loạt, tải ZIP.
- Khôi phục bản gốc sau khi thay ảnh; Cloudinary backup/restore là quy trình riêng và không được giả định đang bật.
- Di chuyển asset sang storage provider khác.

## Tài liệu liên quan

- [Kiến trúc hệ thống](../../technical/architecture.md)
- [Data model và API](../../technical/data-model-api.md)
- [Media gallery hiện tại](../../technical/media-gallery.md)
- [Deployment và vận hành](../../technical/operations-deployment.md)
- [Cloudinary Admin API](https://cloudinary.com/documentation/admin_api)
- [Cloudinary billing and plans](https://cloudinary.com/documentation/billing_and_plans)
- [Thay thế ảnh gốc bằng ảnh đã transform](https://cloudinary.com/documentation/ts_dam_how_can_i_delete_or_modify_the_original_image_uploaded)
