# Frontend và thuật toán cây gia phả

> Liên quan: [Kiến trúc](architecture.md) · [Mô hình/API](data-model-api.md) · [Nghiệp vụ](../business/rules-and-flows.md) · [Theme](../../.github/DESIGN.md)

## Route và shell

| Route | Thành phần chính | Hành vi truy cập |
|---|---|---|
| `/` | `src/views/Root/Root.tsx` | Cây mặc định; hoạt động với fixture public hoặc API đã xác thực. |
| `/persons` | `src/views/Persons/PersonsView.tsx` | `src/proxy.ts` redirect về `/` khi không có cookie phiên; NestJS vẫn bảo vệ API. |
| `/events` | `src/views/Events/EventsView.tsx` | Dùng event API khi có token; service trả danh sách rỗng khi không có token. |
| `/gallery` | `src/views/GalleryManagement/GalleryManagement.tsx` | Proxy yêu cầu có cookie phiên; API quản trị vẫn được NestJS giới hạn role admin. |
| `/login` | `src/app/login/page.tsx` | Trang login. |
| `/guest-login` | `src/app/guest-login/page.tsx` | Đăng nhập bằng mã khách. |

`app/layout.tsx` bọc `Providers` (React Query), `AuthProvider` và `WorkspaceShell`. Shell dùng chung header/sidebar cho các route ứng dụng; login routes bỏ shell. Theme semantic nằm ở `src/app/globals.css`, component shadcn tại `src/components/ui/`; font hiện dùng Commissioner.

## Trạng thái phiên và dữ liệu

- Access token (`family_tree_access`, 15 phút) và refresh token xoay vòng (`family_tree_refresh`, tối đa 30 ngày) là cookie HttpOnly; JavaScript không thể đọc token.
- `AuthContext` khôi phục session qua `POST /api/auth/refresh` và chỉ giữ thông tin user/role trong state phía client.
- `api.ts` gọi cùng origin `/api/backend/*`. Route Handler gắn access token vào Bearer header khi gọi NestJS; khi nhận 401, client refresh cookie rồi retry request một lần.
- `src/proxy.ts` chỉ kiểm tra hiện diện cookie để redirect sớm ở route cần đăng nhập. Mọi request dữ liệu vẫn phải qua JWT/session/role guard phía NestJS.
- `useFamilyData` gọi ba query độc lập: `persons`, `spouses`, `parentChilds`; stale time ở hook là 5 phút. Refetch toàn bộ bằng `Promise.all`.
- Global React Query stale time mặc định 1 phút; hook riêng có thể ghi đè.
- Khi chưa có token, services Person/Spouse/ParentChild trả JSON fixtures và populate reference phía client. Khi có token, gọi backend.
- Cache bị clear khi login/logout để không trộn fixture public với dữ liệu đã xác thực.
- Browser API base URL: `/api/backend`; Route Handler dùng `NEXT_PUBLIC_API_URL` để gọi NestJS, fallback local `http://localhost:9999/api/v1`.

## Pipeline dựng cây

Entry point: [`FamilyTreeFlow.tsx`](../../frontend/src/components/FamilyTree/FamilyTreeFlow.tsx). Dữ liệu đầu vào là persons, spouses, parentChilds và trạng thái lọc cây.

### 1. Tạo map và thế hệ — `generationBuilder.ts`

1. `FamilyTreeFlow` chọn root theo `searchRootPersonId`, nếu không thì tìm `cccd === '0x00001'`, sau cùng fallback phần tử đầu.
2. Tạo `personMap`, `spouseMap` (mỗi person → các Spouse) và `childrenMap` (Spouse ID → ParentChild rows).
3. `buildGenerations` chạy BFS: person hiện tại mở các Spouse record của họ, rồi lấy con qua ParentChild có `parent` là Spouse ID.
4. `visited` chặn vòng lặp/đưa cùng person vào nhiều lần. `maxGenerations` giới hạn số lớp; giá trị `1` tạo genIndex 0 duy nhất.
5. Trả `generations: Person[][]` và `personGeneration: Map<personId, genIndex>`.

### 2. Tính tọa độ X — `positionCalculator.ts`

`calculateNodePositions` dùng đệ quy post-order từ root xuống con, đo chiều rộng block và sau đó apply tọa độ. Mỗi block chứa person, các Spouse, relationship diamonds và nhánh con; người/cặp cha mẹ được căn theo tâm nhóm con.

Thứ tự con trong giai đoạn layout phụ thuộc `sortChildrenByBirthDate`; dữ liệu thiếu birth được giữ thứ tự tương đối do comparator trả `0`.

### 3. Sinh nodes/edges — `nodeRenderer.ts`

- Mỗi generation có box nền và label; chúng là node trực quan độc lập, không phải parent của các node cây.
- Node người chính, node quan hệ hình thoi, và spouse node cho người kết hôn vào được thêm vào `nodes`.
- Person → relationship; relationship → spouse node nếu spouse không thuộc danh sách người đang hiển thị.
- Cạnh từ cha/mẹ tới con xuất phát từ spouse person node được chọn (spouse node tạo riêng nếu người ngoài cây, nếu không dùng person node có sẵn), không xuất phát từ relationship diamond.
- Tọa độ nodes là absolute; không gán `parentId` vì React Flow hiểu tọa độ con là tương đối theo parent.

## Kích thước và giao diện hiện tại

Đọc giá trị thực tại [`layoutConstants.ts`](../../frontend/src/views/constants/layoutConstants.ts); các giá trị quan trọng hiện tại:

| Hằng số | Giá trị |
|---|---:|
| `PERSON_WIDTH` / `RELATIONSHIP_WIDTH` | 128 px |
| `HORIZONTAL_GAP` | 80 px |
| `GEN_VERTICAL_SPACE` | 550 px |
| `GEN_GAP` | 20 px |
| `OFFSET_PERSON` | -10 px |
| `OFFSET_RELATIONSHIP` | 170 px |
| `OFFSET_SPOUSE` | 340 px |
| `GROUP_PADDING` | 100 px |

Không nhầm với tài liệu cũ từng ghi `OFFSET_PERSON=0`, `OFFSET_SPOUSE=350`; code hiện tại là nguồn đúng. Các edge mặc định dùng `smoothstep`; khi chưa đăng nhập, `FamilyTreeFlow` đổi edge sang `default` (Bezier) để đường cong mềm hơn. Tìm kiếm/root và các vị trí overlay điều khiển ở `Root.tsx` và `FloatingControls.tsx`.

## Thứ tự hiển thị

- `sortSpouses`: ưu tiên `wifeOrder`, sau đó `husbandOrder`, rồi `marriageDate` khi đủ dữ liệu.
- Con được sắp theo birth tăng dần trong mỗi Spouse; thiếu ngày sinh có thể giữ thứ tự đầu vào.
- Root tree ưu tiên CCCD `0x00001`; code schema không tạo ràng buộc unique/root marker riêng ngoài unique cccd.

## Ngày và âm lịch

- Hiển thị ngày giao diện theo chuẩn `dd/mm/yyyy` qua `src/utils/dateUtils.ts` tại các chỗ đã dùng formatter.
- `lunarDateUtils.ts` đổi dương sang chuỗi âm tiếng Việt dùng trong node/modal; backend event có bộ tiện ích riêng trong `backend/src/modules/event/utils/`.
- Không parse chuỗi `dd/mm/yyyy` bằng `new Date(string)` một cách mặc định; format này không phải ISO portable. Dùng helper parse/format của dự án.

## Component chính để sửa

| Nhu cầu | Vị trí |
|---|---|
| Cây React Flow | `src/components/FamilyTree/FamilyTreeFlow.tsx` |
| Node person / relationship | `src/components/PersonNode/`, `src/components/RelationshipNode/` |
| Tạo thế hệ và tọa độ | `src/views/utils/generationBuilder.ts`, `positionCalculator.ts` |
| Edge, generation box, render nodes | `src/views/utils/nodeRenderer.ts` |
| Search/overlay/modal trang gốc | `src/views/Root/` |
| Nguồn API và fixture | `src/services/`, `src/data/` |

