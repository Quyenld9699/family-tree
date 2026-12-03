# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 183 files · ~84,558 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1368 nodes · 3380 edges · 94 communities (52 shown, 42 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f179fbc9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout.tsx
- AuthService
- EventsView.tsx
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- mongoose
- UserRoles
- ParentChildService
- gallery.service.ts
- backend/src/constants/index.ts
- ParentChildService
- components.json
- auth.module.ts
- compilerOptions
- AdminGalleryQueryDto
- WorkspaceShell.tsx
- backend/package.json
- EventController
- SearchBar
- Roles
- compilerOptions
- LunarInstance
- mongoose
- eventOccurrence.ts
- dependencies
- error.ts
- sheet.tsx
- PersonsView.tsx
- Tooltip
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- Button
- export-data.js
- event.controller.ts
- UserController
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- gallery.module.ts
- PersonDetailModal
- Input
- PersonDetailModal.tsx
- nest-cli.json
- eslint.config.mjs
- cloudinary.service.ts
- jest@29.7.0
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AppService
- @nestjs/cli@12.0.15
- EventsView
- vercel.json
- EventService
- postcss.config.mjs
- CreatePersonDto
- SelectContent
- PersonDetailModal.tsx
- TreePersonFinder.tsx
- Lunar
- Solar
- EventTrigger
- @types/jest@29.5.14
- tailwind-merge@^3.7.3
- Person
- @types/js-cookie@^3.0.6
- AddSpouseModal
- Root.tsx
- lunarParts.ts
- RolesGuard
- supertest
- ts-jest@29.4.15
- ts-loader@9.6.2
- tsconfig-paths@^4.2.0
- axios
- @types/express@5.0.6
- eslint-config-prettier@^10.1.9
- @types/multer@2.3.0
- @types/node@26.6.11
- @typescript-eslint/parser@8.74.0
- @types/supertest@7.2.1
- @typescript-eslint/eslint-plugin@8.74.0
- SidebarContextProps

## God Nodes (most connected - your core abstractions)
1. `Button()` - 64 edges
2. `react` - 42 edges
3. `Input()` - 39 edges
4. `Person` - 38 edges
5. `@nestjs/common` - 36 edges
6. `Roles()` - 35 edges
7. `lucide-react` - 31 edges
8. `GalleryManagement()` - 30 edges
9. `formatDateDdMmYyyy()` - 29 edges
10. `SelectContent()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `AddPersonModal()` --calls--> `DateInput()`  [EXTRACTED]
  frontend/src/components/AddPersonModal/AddPersonModal.tsx → frontend/src/components/DateInput/DateInput.tsx
- `AddPersonModal()` --calls--> `Modal()`  [EXTRACTED]
  frontend/src/components/AddPersonModal/AddPersonModal.tsx → frontend/src/components/Modal/Modal.tsx

## Import Cycles
- None detected.

## Communities (94 total, 42 thin omitted)

### Community 0 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 1 - "AuthService"
Cohesion: 0.14
Nodes (3): Roles(), AuthController, AuthService

### Community 2 - "EventsView.tsx"
Cohesion: 0.17
Nodes (12): DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), useEvents(), CreateEventInput, EventCalendar, EventNotification (+4 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.13
Nodes (10): Separator(), SidebarContext, SidebarInput(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarRail(), SidebarSeparator(), useSidebar() (+2 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (42): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+34 more)

### Community 7 - "UserRoles"
Cohesion: 0.15
Nodes (12): AccountType, GITHUB, GOOGLE, NORMAL, UserRoles, ADMIN, EDITOR, GUEST (+4 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (12): OptimizeGalleryImageDto, escapeRegex(), GalleryAdminAsset, GalleryCursor, GroupedGalleryAsset, GalleryDocument, GalleryType, IMAGE (+4 more)

### Community 10 - "backend/src/constants/index.ts"
Cohesion: 0.17
Nodes (8): ROLES_KEY, Gender, FEMALE, MALE, UpdatePersonDto, PersonService, Person, PersonSchema

### Community 11 - "ParentChildService"
Cohesion: 0.13
Nodes (8): CreateParentChildDto, UpdateParentChildDto, ParentChildModule, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, mongoose

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.10
Nodes (14): @nestjs/config@12.1.1, @nestjs/jwt@12.0.5, @nestjs/passport@12.0.2, passport-jwt@^4.0.1, AuthModule, LoginDto, JwtStrategy, GuestCode (+6 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 16 - "WorkspaceShell.tsx"
Cohesion: 0.22
Nodes (16): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+8 more)

### Community 17 - "backend/package.json"
Cohesion: 0.09
Nodes (21): author, lunar-javascript@^1.7.7, passport@^0.7.0, reflect-metadata@^0.2.0, rxjs@^7.8.1, streamifier@^0.1.1, @types/streamifier@^0.1.2, description (+13 more)

### Community 19 - "SearchBar"
Cohesion: 0.24
Nodes (5): LoadingOverlay(), LoadingOverlayProps, SearchBar(), FloatingControls(), FloatingControlsProps

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "mongoose"
Cohesion: 0.13
Nodes (7): CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseModule, SpouseService

### Community 24 - "eventOccurrence.ts"
Cohesion: 0.22
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 25 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, mongoose@^8.10.0, @nestjs/common@12.6.3 (+7 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "sheet.tsx"
Cohesion: 0.27
Nodes (7): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), Sidebar()

### Community 28 - "PersonsView.tsx"
Cohesion: 0.14
Nodes (23): PersonsPage(), useFamilyData(), isMale(), Pagination(), PaginationProps, PersonList(), PersonListProps, Toolbar() (+15 more)

### Community 29 - "Tooltip"
Cohesion: 0.27
Nodes (12): AddPersonButton(), AddPersonButtonProps, SidebarMenuButton(), Tooltip(), TooltipContent(), TooltipTrigger(), UserMenu(), UserMenuProps (+4 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.17
Nodes (12): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+4 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.11
Nodes (21): @xyflow/react@12.4.3, DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, RelationshipNodeProps (+13 more)

### Community 34 - "Button"
Cohesion: 0.12
Nodes (21): nextConfig, next@16.4.6, GuestLoginPage(), LoginPage(), ConfirmDialog(), ConfirmDialogProps, Button(), AuthContext (+13 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, tw-animate-css@^1.4.0, @types/node@26.6.11, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.12
Nodes (6): @nestjs/testing@12.6.3, CreateUserDto, UpdateUserDto, UserDocument, UserService, @nestjs/testing

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, lucide-react@^1.86.0, lunar-javascript@1.7.8 (+10 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 46 - "Input"
Cohesion: 0.25
Nodes (14): DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, RelationshipDetailModal(), Input(), Spouse (+6 more)

### Community 47 - "PersonDetailModal.tsx"
Cohesion: 0.14
Nodes (20): AddChildModalProps, AddPersonModalProps, Modal(), ModalProps, SearchBarProps, buttonVariants, Textarea(), Gender (+12 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "cloudinary.service.ts"
Cohesion: 0.22
Nodes (6): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, cloudinary

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): jwt-decode@4.0.0, tailwindcss@^4.3.5, @types/jwt-decode@^2.2.1, engines, node, name, private, version (+3 more)

### Community 54 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, eslint-plugin-prettier@5.5.7, @nestjs/schematics@12.0.17, prettier@3.10.1, source-map-support@^0.5.21, ts-node@^10.9.1 (+13 more)

### Community 55 - "GalleryService"
Cohesion: 0.16
Nodes (3): CloudinaryService, GalleryService, numberOrZero()

### Community 56 - "AppService"
Cohesion: 0.12
Nodes (8): AppController, AppModule, AppService, EventModule, GalleryModule, PersonModule, @nestjs/common, @nestjs/core

### Community 58 - "EventsView"
Cohesion: 0.36
Nodes (7): EventsPage(), EventsView(), handleRefresh(), handleToggle(), refresh(), requestDelete(), requestSyncAll()

### Community 63 - "SelectContent"
Cohesion: 0.10
Nodes (18): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), getSpouseLabel(), PersonForm(), PersonListView() (+10 more)

### Community 64 - "PersonDetailModal.tsx"
Cohesion: 0.31
Nodes (7): PAGE_SIZE_OPTIONS, PageSize, Avatar_Female, Avatar_Male, LOGO_APP, galleryService, lucide-react

### Community 65 - "TreePersonFinder.tsx"
Cohesion: 0.40
Nodes (4): normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption

### Community 70 - "EventTrigger"
Cohesion: 0.33
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 73 - "Person"
Cohesion: 0.05
Nodes (71): AddSpouseModalProps, FamilyTreeFlow(), FamilyTreeFlowProps, getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer() (+63 more)

### Community 76 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 77 - "Root.tsx"
Cohesion: 0.33
Nodes (6): Home(), SetWorkspaceHeaderSlots, useWorkspaceHeaderSlots(), WorkspaceHeaderContext, WorkspaceHeaderSlots, Root()

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 484 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `AppService` to `event.controller.ts`, `UserRoles`, `gallery.service.ts`, `backend/src/constants/index.ts`, `ParentChildService`, `gallery.module.ts`, `auth.module.ts`, `user.service.ts`, `backend/package.json`, `cloudinary.service.ts`, `mongoose`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `BAD_REQUEST` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `AuthService` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `ParentChildService` to `export-data.js`, `UserRoles`, `gallery.service.ts`, `backend/src/constants/index.ts`, `user.service.ts`, `gallery.module.ts`, `auth.module.ts`, `backend/package.json`, `mongoose`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13450292397660818 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `event.service.ts` to `UserRoles`, `gallery.service.ts`, `backend/src/constants/index.ts`, `ParentChildService`, `gallery.module.ts`, `auth.module.ts`, `user.service.ts`, `backend/package.json`, `mongoose`, `AppService`, `dependencies`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06487434248977206 - nodes in this community are weakly interconnected._