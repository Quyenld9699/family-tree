# Gia phả dòng họ

> Một nơi để lưu giữ câu chuyện gia đình, nhìn thấy các thế hệ kết nối với nhau và cùng gìn giữ những ngày quan trọng của dòng họ.

**Không chỉ là một sơ đồ cây.** Ứng dụng giúp gia đình tạo hồ sơ thành viên, nối các mối quan hệ, xem gia phả theo cách trực quan, lưu ảnh và nhắc những dịp đáng nhớ — từ sinh nhật đến ngày giỗ.

[**Mở bản dùng thử**](https://dong-ho-le-dinh.vercel.app/) · [Xem mã nguồn](https://github.com/Quyenld9699/family-tree) · [Tài liệu dự án](docs/README.md)

Bạn có thể mở bản dùng thử để khám phá cây gia phả minh họa mà không cần đăng nhập. Dữ liệu trên bản demo là dữ liệu mẫu, không phải hồ sơ riêng của gia đình bạn.

![Cây gia phả nhiều thế hệ](.github/Example-UI.png)

## Ứng dụng giúp gia đình làm gì?

### Nhìn thấy các thế hệ cùng một nơi

Thay vì ghép thông tin từ nhiều cuốn sổ, tin nhắn và trí nhớ của từng người, gia đình có thể xem các thế hệ trên một cây chung. Cây tự sắp xếp thành từng thế hệ, thể hiện quan hệ hôn phối và con cái, đồng thời giữ các nhánh gia đình dễ theo dõi.

- Phóng to, thu nhỏ và di chuyển trên cây lớn.
- Tìm một thành viên theo tên, chọn người đó để đưa cây tới đúng vị trí.
- Rê chuột lên thành viên hoặc quan hệ để làm nổi bật nhánh con cháu liên quan.
- Chọn một người làm điểm bắt đầu và thu gọn cây còn số thế hệ cần xem.
- Mở hồ sơ ngay trên cây để xem thông tin và các mối quan hệ của người đó.
- Chụp toàn bộ cây thành ảnh PNG hoặc WebP để lưu trữ, chia sẻ hoặc in.

### Lưu hồ sơ và câu chuyện của từng thành viên

Mỗi thành viên có thể có hồ sơ riêng gồm tên, mã định danh, giới tính, ngày sinh, ngày mất, địa chỉ, mô tả và ảnh đại diện. Hồ sơ thể hiện cả thông tin cá nhân lẫn các mối quan hệ trong gia đình.

- Ghi nhận nhiều mối quan hệ vợ/chồng cho một người và thứ tự hôn phối.
- Gắn con với đúng cặp cha mẹ; có thể đánh dấu quan hệ con nuôi.
- Mở danh sách thành viên để tìm kiếm, xem ngày sinh, tình trạng và mã định danh.
- Chỉnh sửa hồ sơ, quan hệ và ảnh theo quyền được cấp.

### Ghi nhớ sinh nhật, ngày giỗ và sự kiện gia đình

Ngày quan trọng không còn phải phụ thuộc vào một người nhớ lịch. Sinh nhật được lấy từ hồ sơ thành viên; ngày giỗ được tính theo âm lịch từ ngày mất. Gia đình cũng có thể tạo các sự kiện riêng như ngày họp họ, lễ mừng thọ hoặc một dịp kỷ niệm.

- Xem các sự kiện sắp tới và lọc theo nhóm.
- Bật hoặc tắt nhắc cho từng sự kiện mà không cần xóa sự kiện.
- Nhận nhắc trên chuông thông báo trong ứng dụng.
- Tùy chọn gửi bản tin nhắc lịch hằng ngày vào nhóm Telegram.
- Khi thông tin ngày sinh hoặc ngày mất thay đổi, sự kiện liên quan được đồng bộ từ hồ sơ.

### Lưu ảnh và quản lý thư viện

Ảnh có thể gắn với hồ sơ thành viên hoặc mối quan hệ, dùng làm ảnh đại diện và xem lại trong thư viện. Ảnh được lưu trên Cloudinary, còn thông tin liên kết được quản lý trong ứng dụng.

- Xem thư viện theo dạng lưới hoặc danh sách, tìm, lọc và phân trang.
- Xem ảnh nào đang liên kết với hồ sơ nào.
- Theo dõi dung lượng ảnh của website và mức sử dụng Cloudinary.
- Tối ưu ảnh sang WebP, thay đổi kích thước; nếu bản mới nhẹ hơn, ứng dụng cập nhật liên kết rồi dọn ảnh cũ.
- Xóa ảnh không còn cần thiết và gỡ các liên kết ảnh tương ứng.

### Phân quyền phù hợp với cách gia đình cùng sử dụng

Không phải ai cũng cần quyền chỉnh sửa. Người quản lý có thể cấp mã truy cập có thời hạn để người thân vào xem hoặc cộng tác cập nhật dữ liệu.

| Vai trò | Có thể làm gì? |
|---|---|
| Khách | Khám phá cây minh họa trên trang công khai. |
| Người xem | Xem dữ liệu gia đình thật bằng mã truy cập được cấp. |
| Người biên tập | Cập nhật hồ sơ, quan hệ, ảnh và sự kiện theo quyền. |
| Quản trị viên | Quản lý người dùng, mã truy cập, thư viện ảnh và đồng bộ sự kiện. |

Giao diện có chế độ sáng/tối, hỗ trợ nhiều kích thước màn hình và dùng tiếng Việt với ngày hiển thị theo dạng `dd/mm/yyyy`.

## Bắt đầu khám phá

1. Mở [bản dùng thử trực tuyến](https://dong-ho-le-dinh.vercel.app/).
2. Thử di chuyển trên cây, phóng to/thu nhỏ, tìm một thành viên và mở hồ sơ.
3. Dùng chức năng chụp cây để tải ảnh về máy.

Muốn quản lý dữ liệu gia đình thật? Hãy triển khai ứng dụng của riêng bạn và kết nối cơ sở dữ liệu, Cloudinary cùng các thông tin cấu hình tương ứng. Hướng dẫn cài đặt, build, biến môi trường và deploy nằm trong [tài liệu vận hành](docs/technical/operations-deployment.md).

## Dành cho cộng đồng IT

Đây là dự án full-stack có thể tự triển khai và mở rộng:

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui và React Flow.
- **Backend:** NestJS, REST API, MongoDB và Mongoose.
- **Ảnh:** Cloudinary.
- **Triển khai hiện tại:** frontend và backend trên Vercel; MongoDB lưu dữ liệu nghiệp vụ.

Mã nguồn được tổ chức thành hai project trong cùng workspace: [`frontend/`](frontend/) và [`backend/`](backend/). Bắt đầu đọc dự án ở [bản đồ tài liệu](docs/README.md); tài liệu này dẫn tới phần nghiệp vụ, mô hình dữ liệu, thuật toán cây, xác thực, gallery và hướng dẫn vận hành.

## Cùng cải thiện dự án

Bạn có thể giúp dự án tốt hơn bằng cách báo lỗi, đề xuất tính năng, cải thiện tài liệu hoặc gửi pull request. Khi chia sẻ dữ liệu gia đình thật, hãy chỉ dùng cơ sở dữ liệu và tài khoản dịch vụ do bạn kiểm soát; bản demo công khai chỉ dùng dữ liệu minh họa.

## English

**Family Tree** is a family-history app for bringing generations, relationships, photos, and important dates together. Explore an interactive family tree, manage member profiles and family connections, keep track of birthdays and lunar memorial days, organize photos, and share a full-tree image. A public demo is available at [dong-ho-le-dinh.vercel.app](https://dong-ho-le-dinh.vercel.app/); it uses sample data. The app is built with Next.js, NestJS, MongoDB, React Flow, and Cloudinary.

---

<div align="center">
  <sub>Gìn giữ ký ức gia đình, kết nối các thế hệ.</sub>
</div>
