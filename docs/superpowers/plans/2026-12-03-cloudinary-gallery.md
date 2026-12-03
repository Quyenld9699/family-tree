# Cloudinary Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an admin-only `/gallery` page backed by MongoDB Gallery records that reports website image bytes and Cloudinary storage remaining, and supports safe delete and WebP/resize replacement.

**Architecture:** MongoDB Gallery is the list source and stores Cloudinary size/format/dimension metadata. Backend admin endpoints enrich and mutate only assets referenced by Gallery records, keep known avatar URLs synchronized, and use Cloudinary Usage API for account storage limits. Frontend provides grid/list management and uses Cloudinary delivery transforms with `next/image unoptimized` to avoid double optimization.

**Tech Stack:** NestJS 12, Mongoose 8, Cloudinary Node SDK 2, Next.js 16 App Router, React Query, TypeScript, shadcn/ui, Tailwind CSS 4, React Flow app shell.

**Spec:** [`docs/superpowers/specs/2026-12-03-cloudinary-gallery-design.md`](../../specs/2026-12-03-cloudinary-gallery-design.md)

## Global Constraints

- The inventory contains only unique Cloudinary public IDs referenced by Gallery documents where `type=IMAGE`.
- Website image size is the sum of unique Gallery image asset bytes; account free storage is `max(0, storage.limit - storage.usage)` only when the Usage API returns that limit.
- All management endpoints, including reads, require JWT role `admin`; Cloudinary credentials remain backend-only.
- Optimize by creating a new WebP asset, comparing bytes, updating Gallery and known Person avatar references, then deleting the old asset only after database updates succeed.
- Cloudinary WebP images rendered in Next use `<Image unoptimized>`; Cloudinary creates thumbnail size/delivery transforms once.
- Do not run frontend build or test suites without user permission; do not add tests unless requested.
- After source-code changes, run `graphify update .` before making any further source-code edits.
- Read relevant installed Next.js 16 documentation under `frontend/node_modules/next/dist/docs/` before editing frontend code.

---

### Task 1: Store Gallery asset metadata and add Cloudinary helpers

**Files:**
- Modify: `backend/src/modules/gallery/schemas/gallery.schema.ts`
- Modify: `backend/src/modules/gallery/gallery.service.ts`
- Modify: `backend/src/modules/cloudinary/cloudinary.service.ts`

**Interfaces:**
- Add optional Gallery metadata fields: `bytes?: number`, `format?: string`, `width?: number`, `height?: number`, `folder?: string`, `cloudinaryAvailable?: boolean`.
- Add Cloudinary methods:
  - `getResourcesByPublicIds(publicIds: string[]): Promise<CloudinaryResource[]>` using SDK `api.resources_by_ids` in batches no larger than 100.
  - `getUsage(): Promise<CloudinaryUsage>` using `api.usage`.
  - `createWebpCandidate(source: CloudinaryResource, options: OptimizeImageOptions): Promise<CloudinaryResource>` using a Cloudinary delivery URL with validated `f_webp`/`q_auto:good`/`c_limit` transformations and a new collision-safe public ID in the source folder.
  - Keep `deleteImage(publicId)` as the single delete operation.
- On normal gallery upload, copy `bytes`, `format`, dimensions, folder and availability from Cloudinary upload result into the Gallery document.

```ts
type CloudinaryResource = {
  public_id: string;
  secure_url: string;
  bytes: number;
  format: string;
  width?: number;
  height?: number;
  asset_folder?: string;
  created_at?: string;
};
```

- [ ] Read the Cloudinary Node SDK type declarations for `resources_by_ids` and `usage`, and inspect current uploads to confirm the resource fields used for metadata.
- [ ] Extend Gallery schema with optional metadata fields and an index supporting `type`, `createdAt` and `publicId` queries.
- [ ] Populate optional metadata in the existing `uploadImage` save path without changing current upload response fields.
- [ ] Add typed Cloudinary resource/usage/candidate helper methods, validate candidate transformation parameters on the server, and preserve the source folder while choosing a unique candidate ID.

### Task 2: Add admin-only inventory, summary, usage, delete and optimize endpoints

**Files:**
- Create: `backend/src/modules/gallery/dto/admin-gallery-query.dto.ts`
- Create: `backend/src/modules/gallery/dto/optimize-gallery-image.dto.ts`
- Modify: `backend/src/modules/gallery/gallery.controller.ts`
- Modify: `backend/src/modules/gallery/gallery.service.ts`
- Modify: `backend/src/modules/gallery/schemas/gallery.schema.ts`

**Interfaces:**
- `GET /api/v1/gallery/admin/assets` query:
  `{ cursor?: string; limit?: number; q?: string; folder?: string; linked?: 'all' | 'linked' | 'unlinked'; sort?: 'createdAt' | 'bytes'; order?: 'asc' | 'desc' }`.
- `GET /api/v1/gallery/admin/summary` returns
  `{ imageCount: number; totalBytes: number; unavailableCount: number }` for unique image public IDs.
- `GET /api/v1/gallery/admin/usage` returns normalized
  `{ plan?: string; storageUsage: number; storageLimit: number | null; storageRemaining: number | null; creditsUsage?: number; creditsLimit?: number; lastUpdated?: string }`.
- `DELETE /api/v1/gallery/admin/assets/:id` accepts Gallery document ID and returns deletion/reference cleanup counts.
- `POST /api/v1/gallery/admin/assets/:id/optimize` accepts
  `{ maxWidth?: number; maxHeight?: number; quality: 'auto:good' | 'auto:best' }` and returns `{ status: 'optimized' | 'unchanged' | 'partial'; oldBytes: number; newBytes: number; oldPublicId?: string; newPublicId?: string }`.
- List response:
  `{ items: GalleryAdminAsset[]; nextCursor: string | null; totalCount: number; totalBytes: number }`, where each item groups Gallery docs sharing a public ID and exposes `galleryIds` and known linked people.

```ts
type GalleryAdminAsset = {
  publicId: string;
  galleryIds: string[];
  url: string;
  type: 'IMAGE';
  bytes: number;
  format: string;
  width: number | null;
  height: number | null;
  folder: string | null;
  createdAt: string;
  available: boolean;
  linkedPeople: Array<{ id: string; name: string; avatar?: string }>;
};
```

- [ ] Create DTOs with class-validator constraints: page size 1–100, bounded text filters, supported sort/order, dimensions 1–6000, and quality enum.
- [ ] Add Gallery admin controller methods under `gallery/admin` with JWT and RolesGuard plus `@Roles(UserRoles.ADMIN)` on every method; keep existing upload/profile routes intact.
- [ ] Implement cursor pagination on grouped unique public IDs, escaped search text, folder prefix, linkage filtering, and stable ordering; do not accept raw Cloudinary search expressions from clients.
- [ ] Backfill missing size/format/dimension/folder values by calling `getResourcesByPublicIds` in batches; persist returned metadata and mark missing Cloudinary resources unavailable.
- [ ] Compute summary over unique image public IDs so duplicated Gallery documents do not double-count bytes. Keep website bytes distinct from Cloudinary account usage.
- [ ] Implement Usage API mapping. Cache successful usage responses for five minutes, and allow explicit refresh via query flag; if storage limit is absent, return `storageLimit: null` and `storageRemaining: null`.
- [ ] Implement delete ordering: resolve Gallery IDs/public ID/known URLs and impact counts; delete Cloudinary asset first; only on success or not-found remove all matching Gallery documents and unset matching `Person.avatar` values. Return a partial result if Cloudinary deletion succeeded but Mongo cleanup failed.
- [ ] Implement optimize ordering: create a new WebP candidate; if candidate bytes are not smaller, delete candidate and return `unchanged`. If smaller, update every Gallery record sharing old public ID and matching Person avatar URLs; if any DB update fails, keep old Cloudinary asset and best-effort remove the candidate. Delete old Cloudinary asset only after metadata updates succeed. If old deletion fails, retain new metadata and return `partial` with old public ID for cleanup.
- [ ] Limit batch mutation concurrency to two assets in one request and return per-asset outcomes; guard against overlapping mutation requests per public ID within the running service process.
- [ ] Run `npm run build --prefix backend` and fix compilation errors without running Jest.

### Task 3: Build the admin Gallery route and image-safe UI

**Files:**
- Modify: `frontend/src/components/WorkspaceShell/WorkspaceShell.tsx`
- Create: `frontend/src/app/gallery/page.tsx`
- Create: `frontend/src/views/GalleryManagement/GalleryManagement.tsx`
- Create: `frontend/src/views/GalleryManagement/GalleryImageCard.tsx`
- Create: `frontend/src/utils/cloudinaryImageUrl.ts`
- Modify: `frontend/src/services/galleryService.ts`
- Create: `frontend/src/types/adminGallery.ts`

**Interfaces:**
- Frontend methods: `listAdminAssets(params)`, `getAdminSummary()`, `getAdminUsage(refresh?)`, `deleteAdminAsset(galleryId)`, and `optimizeAdminAsset(galleryId, options)`.
- `GalleryManagement` owns list/summary/usage queries, filters, grid/list mode, page selection and mutation state.
- `GalleryImageCard` renders the same asset summary in grid and list modes, accepts an explicit `viewMode`, and delegates actions through typed callbacks.
- `cloudinaryImageUrl(url, { width, height })` adds a size-limited Cloudinary delivery transformation while preserving the stored original for preview.

```ts
type AdminGalleryAssetsResponse = {
  items: GalleryAdminAsset[];
  nextCursor: string | null;
  totalCount: number;
  totalBytes: number;
};
```

- [ ] Read installed Next.js guides for App Router page/layout and Image properties from `frontend/node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` and `frontend/node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`; reread `12-images.md` for remote behavior.
- [ ] Inspect current auth loading behavior and shadcn primitives in `frontend/src/components/ui`; use existing Button/Input/Sidebar and semantic theme tokens.
- [ ] Add “Thư viện ảnh” to shared sidebar navigation only when `isAdmin` is true; add App Router page that renders the management view within the shared shell.
- [ ] Add typed Gallery request/response DTOs and galleryService calls for all admin endpoints; leave existing modal upload/person/spouse methods unchanged.
- [ ] Implement a responsive summary row with website image count/bytes and Cloudinary storage used/limit/remaining; make unavailable limit and usage fetch errors explicit.
- [ ] Implement debounced search, folder and linked filters, sort, cursor pagination, grid/list toggle and per-page multi-select. Reset cursor and selection when filters or sort change.
- [ ] Render thumbnail URLs via `cloudinaryImageUrl` and `<Image unoptimized>`, adding Cloudinary resize parameters once; render original preview with `unoptimized` and no compression transformation. Reuse existing remotePatterns for `res.cloudinary.com`.
- [ ] Add preview/details dialog with public ID, URL, dimensions, format, bytes, related Gallery entries and person links; include copy URL/public ID actions.
- [ ] Add shadcn confirmation dialogs for selected delete/optimize actions. Confirm destructive behavior, show per-image busy state, and report partial results/bytes saved; bulk actions operate only on currently selected unique asset IDs.
- [ ] Run frontend static typecheck only: `npx tsc --noEmit -p tsconfig.json` from `frontend`. Do not run `npm run build`.

### Task 4: Refresh Graphify, update project docs and verify the finished flow

**Files:**
- Modify: `docs/technical/media-gallery.md`
- Modify: `docs/technical/data-model-api.md`
- Modify: `docs/README.md` if it needs a new Gallery navigation link.

- [ ] After all source-code changes in Tasks 1–3 are complete, run `graphify update .` immediately before any further source-code edit; inspect the output and graphify diff.
- [ ] Update media gallery documentation with admin APIs, metadata/backfill, storage accounting distinction, delete/replace consistency, and the `next/image unoptimized` rule.
- [ ] Update API index documentation with the new admin routes and role restrictions.
- [ ] Run backend build and frontend static TypeScript check specified above after documentation edits; do not build frontend or run/add tests.
- [ ] Review final diff for unrelated changes; leave pre-existing modified or untracked files untouched and do not deploy.

---

## Execution notes

- All image mutation responses identify the affected unique asset by Gallery IDs/public IDs; never expose Cloudinary API credentials.
- Gallery account storage usage may include assets outside this site, derived images and backups; the website total only counts distinct Cloudinary originals referenced by Gallery image records.
- The front end uses Cloudinary resizing for thumbnails and bypasses Next image optimization for all Cloudinary images.
- No frontend build, deployment, or tests are part of this plan without separate user permission.
