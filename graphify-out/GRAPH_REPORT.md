# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 178 files · ~83,479 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1337 nodes · 3036 edges · 80 communities (47 shown, 33 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f5f6046`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nodeRenderer.ts
- AuthService
- EventsView.tsx
- sidebar.tsx
- GalleryManagement.tsx
- person.controller.ts
- SpouseController
- @nestjs/common
- ParentChildService
- gallery.service.ts
- UserController
- app.module.ts
- components.json
- auth.module.ts
- compilerOptions
- UserService
- Person
- backend/package.json
- Roles
- create-admin.ts
- Roles
- compilerOptions
- LunarInstance
- ParentChildService
- layout.tsx
- dependencies
- error.ts
- Root.tsx
- PersonsView.tsx
- PersonDetailModal
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- AuthContext.tsx
- OptimizeGalleryImageDto
- sheet.tsx
- AdminGalleryQueryDto
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- export-data.js
- Button
- AddSpouseModal
- nest-cli.json
- eslint.config.mjs
- galleryService.ts
- .update
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AppService
- CloudinaryService
- AddChildModal
- vercel.json
- SidebarContextProps
- postcss.config.mjs
- WorkspaceShell.tsx
- eslint-config-prettier@9.1.2
- cloudinary.module.ts
- prettier@3.10.1
- Lunar
- Solar
- eslint-plugin-prettier@5.5.7
- ts-node@^10.9.1
- @types/multer@2.3.0
- @types/supertest@7.2.1
- @types/bcrypt@^6.0.0
- axios
- tsconfig-paths@^4.2.0
- tailwind-merge@^3.7.3
- eslint-config-prettier@^10.1.9
- tw-animate-css@^1.4.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 62 edges
2. `react` - 39 edges
3. `Person` - 38 edges
4. `@nestjs/common` - 36 edges
5. `Roles()` - 34 edges
6. `formatDateDdMmYyyy()` - 29 edges
7. `GalleryManagement()` - 26 edges
8. `SpouseWithDetails` - 26 edges
9. `useAuth()` - 25 edges
10. `@nestjs/mongoose` - 25 edges

## Surprising Connections (you probably didn't know these)
- `PersonDetailModalProps` --references--> `Person`  [EXTRACTED]
  frontend/src/components/PersonDetailModal/PersonDetailModal.tsx → frontend/src/services/personService.ts
- `PersonListViewProps` --references--> `Person`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/services/personService.ts
- `PersonNodeRenderer()` --calls--> `PersonNode`  [EXTRACTED]
  frontend/src/components/FamilyTree/FamilyTreeFlow.tsx → frontend/src/components/PersonNode/PersonNode.tsx
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `GalleryManagement()` --calls--> `GalleryImageCard()`  [EXTRACTED]
  frontend/src/views/GalleryManagement/GalleryManagement.tsx → frontend/src/views/GalleryManagement/GalleryImageCard.tsx

## Import Cycles
- None detected.

## Communities (80 total, 33 thin omitted)

### Community 0 - "nodeRenderer.ts"
Cohesion: 0.12
Nodes (27): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, HORIZONTAL_GAP, OFFSET_PERSON (+19 more)

### Community 1 - "AuthService"
Cohesion: 0.18
Nodes (3): AuthController, AuthService, LoginDto

### Community 2 - "EventsView.tsx"
Cohesion: 0.08
Nodes (33): EventsPage(), ConfirmDialog(), ConfirmDialogProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), useEvents() (+25 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.12
Nodes (18): Input(), Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarProvider() (+10 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.12
Nodes (22): GalleryPage(), Dialog(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader(), DialogOverlay(), DialogPortal() (+14 more)

### Community 5 - "person.controller.ts"
Cohesion: 0.07
Nodes (7): Gender, FEMALE, MALE, CreatePersonDto, UpdatePersonDto, PersonController, PersonService

### Community 6 - "SpouseController"
Cohesion: 0.10
Nodes (3): CreateSpouseDto, UpdateSpouseDto, SpouseController

### Community 7 - "@nestjs/common"
Cohesion: 0.28
Nodes (11): Roles(), ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+3 more)

### Community 8 - "ParentChildService"
Cohesion: 0.10
Nodes (3): CreateParentChildDto, UpdateParentChildDto, ParentChildController

### Community 9 - "gallery.service.ts"
Cohesion: 0.12
Nodes (13): CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, GalleryAdminAsset, GalleryCursor, GroupedGalleryAsset, Gallery, GalleryDocument (+5 more)

### Community 11 - "app.module.ts"
Cohesion: 0.17
Nodes (9): EventModule, GalleryModule, GallerySchema, ParentChildModule, PersonModule, Person, PersonSchema, SpouseModule (+1 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.18
Nodes (7): AuthModule, JwtStrategy, GuestCode, GuestCodeDocument, GuestCodeSchema, @nestjs/config, @nestjs/jwt

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "UserService"
Cohesion: 0.20
Nodes (3): UserDocument, UserService, @nestjs/testing

### Community 16 - "Person"
Cohesion: 0.09
Nodes (35): AddSpouseModalProps, FamilyTreeFlow(), FamilyTreeFlowProps, NodeClickContext, NodeClickHandlers, nodeTypes, PersonNodeRenderer(), RelationshipNodeRenderer() (+27 more)

### Community 17 - "backend/package.json"
Cohesion: 0.11
Nodes (17): author, description, supertest@7.3.2, ts-jest@29.4.15, @types/jest@29.5.14, @typescript-eslint/eslint-plugin@8.74.0, engines, node (+9 more)

### Community 18 - "Roles"
Cohesion: 0.07
Nodes (20): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START, EventController, addDays() (+12 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "ParentChildService"
Cohesion: 0.11
Nodes (9): ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, Spouse, SpouseDocument, SpouseSchema, SpouseService (+1 more)

### Community 24 - "layout.tsx"
Cohesion: 0.15
Nodes (12): @xyflow/react@12.4.3, metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE (+4 more)

### Community 25 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0 (+23 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "Root.tsx"
Cohesion: 0.12
Nodes (16): Home(), AddPersonButton(), AddPersonButtonProps, SearchBar(), useWorkspaceHeaderSlots(), useFamilyData(), FloatingControls(), FloatingControlsProps (+8 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.14
Nodes (23): PersonsPage(), AddPersonModal(), handleClose(), resetForm(), LoadingOverlay(), LoadingOverlayProps, useAuth(), Pagination() (+15 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.09
Nodes (15): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, CreateEventDto (+7 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.08
Nodes (34): nextConfig, PersonDetailModalProps, PAGE_SIZE_OPTIONS, PageSize, PersonListView(), getBirthDate(), PersonListViewProps, PersonNode (+26 more)

### Community 34 - "AuthContext.tsx"
Cohesion: 0.47
Nodes (4): UserMenuProps, AuthContext, AuthContextType, User

### Community 36 - "sheet.tsx"
Cohesion: 0.26
Nodes (8): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar()

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/node@26.6.11, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.10
Nodes (11): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, User, UserSchema, UserModule (+3 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 45 - "Button"
Cohesion: 0.11
Nodes (30): GuestLoginPage(), LoginPage(), AddChildModalProps, AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery() (+22 more)

### Community 47 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "galleryService.ts"
Cohesion: 0.15
Nodes (14): GalleryImage, AdminGalleryAsset, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary, GalleryMutationResult (+6 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): shadcn@^4.23.1, tailwindcss@^4.3.5, @types/react@19.3.3, engines, node, name, private, version (+3 more)

### Community 54 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, eslint@^8.42.0, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3, source-map-support@^0.5.21, ts-loader@9.6.2 (+16 more)

### Community 55 - "GalleryService"
Cohesion: 0.28
Nodes (3): escapeRegex(), GalleryService, numberOrZero()

### Community 62 - "WorkspaceShell.tsx"
Cohesion: 0.13
Nodes (20): GuestCodeModal(), formatDate(), SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader() (+12 more)

## Knowledge Gaps
- **32 isolated node(s):** `DAY_OF`, `ONE_DAY`, `ONE_MONTH`, `ONE_WEEK`, `WEEK_START` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 485 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `cloudinary.module.ts`, `gallery.service.ts`, `user.service.ts`, `app.module.ts`, `auth.module.ts`, `backend/package.json`, `create-admin.ts`, `ParentChildService`, `AppService`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `DAY_OF`, `ONE_DAY`, `ONE_MONTH` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `nodeRenderer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/common` to `AuthService`, `AdminGalleryQueryDto`, `person.controller.ts`, `SpouseController`, `ParentChildService`, `UserController`, `.revokeGuestCode`, `Roles`, `Roles`, `ParentChildService`, `CloudinaryService`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07665505226480836 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `app.module.ts` to `gallery.service.ts`, `user.service.ts`, `auth.module.ts`, `backend/package.json`, `ParentChildService`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11612903225806452 - nodes in this community are weakly interconnected._