# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 180 files · ~83,675 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1354 nodes · 3120 edges · 92 communities (54 shown, 38 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d4b7d96f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FamilyTreeFlow.tsx
- AuthService
- EventsView.tsx
- sidebar.tsx
- sheet.tsx
- person.controller.ts
- mongoose
- @nestjs/common
- ParentChildService
- gallery.service.ts
- eventOccurrence.ts
- CreateUserDto
- components.json
- auth.module.ts
- compilerOptions
- AdminGalleryQueryDto
- Person
- backend/package.json
- EventController
- FamilyTreeFlow.tsx
- Roles
- compilerOptions
- LunarInstance
- layout.tsx
- dependencies
- error.ts
- Person
- PersonsView.tsx
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- eslint@^8.42.0
- OptimizeGalleryImageDto
- GalleryManagement.tsx
- WorkspaceShell.tsx
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- user.module.ts
- PersonDetailModal
- Button
- AddSpouseModal.tsx
- nest-cli.json
- eslint.config.mjs
- prettier@3.10.1
- source-map-support@^0.5.21
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AppService
- GalleryManagement
- Root.tsx
- vercel.json
- SidebarContextProps
- postcss.config.mjs
- CreateEventDto
- AddChildModal
- PersonNode.tsx
- SearchBar
- Lunar
- Solar
- @types/express@5.0.6
- @types/jest@29.5.14
- galleryService.ts
- positionCalculator.ts
- EventService
- EventTrigger
- AddSpouseModal
- GioBellIcon.tsx
- TelegramService
- lunarParts.ts
- ParentChildForm
- eslint-config-prettier@9.1.2
- @nestjs/schematics@12.0.17
- ts-node@^10.9.1
- tsconfig-paths@^4.2.0
- axios
- @types/multer@2.3.0
- eslint-config-prettier@^10.1.9
- tw-animate-css@^1.4.0
- @types/node@26.6.11
- @typescript-eslint/parser@8.74.0
- @types/supertest@7.2.1
- @typescript-eslint/eslint-plugin@8.74.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 64 edges
2. `react` - 40 edges
3. `Person` - 38 edges
4. `@nestjs/common` - 36 edges
5. `Roles()` - 35 edges
6. `formatDateDdMmYyyy()` - 29 edges
7. `lucide-react` - 29 edges
8. `SpouseWithDetails` - 26 edges
9. `GalleryManagement()` - 26 edges
10. `useAuth()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `RelationshipDetailModalProps` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/components/RelationshipDetailModal/RelationshipDetailModal.tsx → frontend/src/services/spouseService.ts
- `PersonNodeRenderer()` --calls--> `PersonNode`  [EXTRACTED]
  frontend/src/components/FamilyTree/FamilyTreeFlow.tsx → frontend/src/components/PersonNode/PersonNode.tsx
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts

## Import Cycles
- None detected.

## Communities (92 total, 38 thin omitted)

### Community 0 - "FamilyTreeFlow.tsx"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 2 - "EventsView.tsx"
Cohesion: 0.10
Nodes (26): EventsPage(), useEvents(), CreateEventInput, EventCalendar, eventService, EventSourceType, EventTrigger, FamilyEvent (+18 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.12
Nodes (17): Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarProvider(), SidebarRail() (+9 more)

### Community 4 - "sheet.tsx"
Cohesion: 0.26
Nodes (8): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar()

### Community 5 - "person.controller.ts"
Cohesion: 0.06
Nodes (12): Gender, FEMALE, MALE, EventModule, GalleryModule, CreatePersonDto, UpdatePersonDto, PersonController (+4 more)

### Community 6 - "mongoose"
Cohesion: 0.06
Nodes (11): __dirname, __dirname, CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseController (+3 more)

### Community 7 - "@nestjs/common"
Cohesion: 0.26
Nodes (10): ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER, @nestjs/common (+2 more)

### Community 8 - "ParentChildService"
Cohesion: 0.07
Nodes (8): CreateParentChildDto, UpdateParentChildDto, ParentChildController, ParentChildModule, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 9 - "gallery.service.ts"
Cohesion: 0.10
Nodes (18): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryService, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset (+10 more)

### Community 10 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.16
Nodes (7): LoginDto, JwtStrategy, GuestCode, GuestCodeDocument, GuestCodeSchema, @nestjs/config, @nestjs/jwt

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 16 - "Person"
Cohesion: 0.17
Nodes (11): api, LoginResponse, baseUrl, FamilyEdge, FamilyNode, ParentChild, parentChildService, PersonWithGenerations (+3 more)

### Community 17 - "backend/package.json"
Cohesion: 0.09
Nodes (21): author, lunar-javascript@^1.7.7, passport@^0.7.0, reflect-metadata@^0.2.0, rxjs@^7.8.1, streamifier@^0.1.1, @types/streamifier@^0.1.2, description (+13 more)

### Community 19 - "FamilyTreeFlow.tsx"
Cohesion: 0.18
Nodes (13): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, PersonNodeRenderer(), RelationshipNodeRenderer(), subscribeToDesktopViewport() (+5 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 24 - "layout.tsx"
Cohesion: 0.16
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 25 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1 (+12 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "Person"
Cohesion: 0.18
Nodes (16): AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, SpouseFormProps, ParentChildWithDetails (+8 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.15
Nodes (21): PersonsPage(), useAuth(), useFamilyData(), Pagination(), PaginationProps, PersonListProps, Toolbar(), ToolbarProps (+13 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.20
Nodes (11): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+3 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.17
Nodes (12): RelationshipNodeProps, TRelationshipNode, Gender, FEMALE, MALE, GenHeight, MALE_COLOR, PersonNodeHeight (+4 more)

### Community 36 - "GalleryManagement.tsx"
Cohesion: 0.17
Nodes (15): GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent(), DialogDescription() (+7 more)

### Community 37 - "WorkspaceShell.tsx"
Cohesion: 0.15
Nodes (20): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+12 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/jwt-decode@^2.2.1, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.10
Nodes (6): bcrypt@^6.0.0, UserDocument, UserController, UserService, bcrypt, @nestjs/testing

### Community 42 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @base-ui/react@^1.9.0, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0, next@16.4.6 (+12 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 44 - "user.module.ts"
Cohesion: 0.21
Nodes (7): AccountType, GITHUB, GOOGLE, NORMAL, User, UserSchema, UserModule

### Community 45 - "PersonDetailModal"
Cohesion: 0.13
Nodes (4): PersonDetailModal(), CAN_VI, CHI_VI, toVietnameseLunarDate()

### Community 46 - "Button"
Cohesion: 0.12
Nodes (17): GuestLoginPage(), LoginPage(), AddPersonButton(), AddPersonButtonProps, ConfirmDialog(), ConfirmDialogProps, TreePersonFinderProps, TreePersonOption (+9 more)

### Community 47 - "AddSpouseModal.tsx"
Cohesion: 0.15
Nodes (22): AddChildModalProps, AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, Modal() (+14 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.14
Nodes (13): class-variance-authority@^0.7.1, lunar-javascript@1.7.8, @types/js-cookie@^3.0.6, @types/node@26.6.11, engines, node, lunar-javascript, @types/node (+5 more)

### Community 54 - "devDependencies"
Cohesion: 0.10
Nodes (20): devDependencies, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, supertest@7.3.2, ts-jest@29.4.15, ts-loader@9.6.2 (+12 more)

### Community 56 - "AppService"
Cohesion: 0.14
Nodes (5): AppController, AppModule, AppService, AuthModule, @nestjs/core

### Community 57 - "GalleryManagement"
Cohesion: 0.23
Nodes (8): GalleryPage(), errorText(), formatBytes(), formatDate(), GalleryManagement(), refreshGallery(), refreshUsage(), runSelectedAction()

### Community 58 - "Root.tsx"
Cohesion: 0.35
Nodes (8): Home(), AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals(), Root()

### Community 63 - "AddChildModal"
Cohesion: 0.20
Nodes (4): AddChildModal(), AddPersonModal(), handleClose(), resetForm()

### Community 64 - "PersonNode.tsx"
Cohesion: 0.12
Nodes (23): nextConfig, DeceasedHalo(), DeceasedHaloProps, PAGE_SIZE_OPTIONS, PageSize, PersonListView(), getBirthDate(), PersonNode (+15 more)

### Community 65 - "SearchBar"
Cohesion: 0.24
Nodes (5): LoadingOverlay(), LoadingOverlayProps, SearchBar(), FloatingControls(), FloatingControlsProps

### Community 72 - "galleryService.ts"
Cohesion: 0.13
Nodes (18): GalleryImage, galleryService, AdminGalleryAsset, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary (+10 more)

### Community 73 - "positionCalculator.ts"
Cohesion: 0.20
Nodes (17): HORIZONTAL_GAP, buildChildrenByParentMap(), buildGenerations(), buildGen(), renderPerson(), renderSpouseRelationship(), calculateNodePositions(), applyLayout() (+9 more)

### Community 75 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 76 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 77 - "GioBellIcon.tsx"
Cohesion: 0.43
Nodes (5): DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), EventNotification

## Knowledge Gaps
- **32 isolated node(s):** `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST`, `NOT_ACTIVATE_ACCOUNT`, `NOT_FOUND` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 481 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `person.controller.ts`, `mongoose`, `ParentChildService`, `gallery.service.ts`, `user.service.ts`, `user.module.ts`, `auth.module.ts`, `backend/package.json`, `AppService`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `Roles` to `AuthService`, `person.controller.ts`, `mongoose`, `@nestjs/common`, `ParentChildService`, `user.service.ts`, `AdminGalleryQueryDto`, `EventController`, `.uploadFile`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11822660098522167 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `event.service.ts` to `person.controller.ts`, `mongoose`, `ParentChildService`, `gallery.service.ts`, `user.service.ts`, `user.module.ts`, `auth.module.ts`, `backend/package.json`, `AppService`, `dependencies`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `person.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05641025641025641 - nodes in this community are weakly interconnected._