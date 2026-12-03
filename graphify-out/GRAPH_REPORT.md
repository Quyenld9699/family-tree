# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 183 files · ~84,317 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1368 nodes · 3352 edges · 81 communities (55 shown, 26 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef73d333`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FamilyTreeFlow.tsx
- AuthService
- EventsView.tsx
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- mongoose
- @nestjs/common
- ParentChildService
- gallery.service.ts
- backend/src/constants/index.ts
- ParentChildService
- components.json
- auth.module.ts
- compilerOptions
- AdminGalleryQueryDto
- Person
- backend/package.json
- EventService
- FamilyTreeFlow.tsx
- Roles
- compilerOptions
- LunarInstance
- mongoose
- layout.tsx
- dependencies
- error.ts
- Person
- PersonsView.tsx
- Root.tsx
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- EventsView.tsx
- export-data.js
- GalleryManagement.tsx
- WorkspaceShell.tsx
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- @nestjs/mongoose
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
- Root.tsx
- vercel.json
- SidebarContextProps
- postcss.config.mjs
- @types/bcrypt@^6.0.0
- SelectContent
- PersonListView.tsx
- Button
- Lunar
- Solar
- typescript@6.0.3
- @types/jest@29.5.14
- tailwind-merge@^3.7.3
- positionCalculator.ts
- @types/js-cookie@^3.0.6
- AddSpouseModal
- formatDateDdMmYyyy
- tsconfig-paths@^4.2.0
- axios
- eslint-config-prettier@^10.1.9
- @typescript-eslint/parser@8.74.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 64 edges
2. `react` - 42 edges
3. `Input()` - 39 edges
4. `Person` - 38 edges
5. `@nestjs/common` - 36 edges
6. `Roles()` - 35 edges
7. `lucide-react` - 31 edges
8. `GalleryManagement()` - 30 edges
9. `SelectContent()` - 29 edges
10. `formatDateDdMmYyyy()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `GuestCodeModal()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/components/GuestCodeModal/GuestCodeModal.tsx → frontend/src/components/ui/button.tsx
- `GuestCodeModal()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/GuestCodeModal/GuestCodeModal.tsx → frontend/src/components/ui/input.tsx
- `GuestCodeModal()` --calls--> `SelectContent()`  [EXTRACTED]
  frontend/src/components/GuestCodeModal/GuestCodeModal.tsx → frontend/src/components/ui/select.tsx

## Import Cycles
- None detected.

## Communities (81 total, 26 thin omitted)

### Community 0 - "FamilyTreeFlow.tsx"
Cohesion: 0.15
Nodes (20): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+12 more)

### Community 1 - "AuthService"
Cohesion: 0.14
Nodes (3): Roles(), AuthController, AuthService

### Community 2 - "EventsView.tsx"
Cohesion: 0.13
Nodes (16): EventsPage(), GioBellIconProps, useEvents(), CreateEventInput, EventCalendar, EventNotification, eventService, EventSourceType (+8 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.13
Nodes (14): Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarRail(), SidebarSeparator() (+6 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.12
Nodes (21): GalleryPage(), Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+13 more)

### Community 7 - "@nestjs/common"
Cohesion: 0.20
Nodes (7): ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (12): OptimizeGalleryImageDto, escapeRegex(), GalleryAdminAsset, GalleryCursor, GroupedGalleryAsset, GalleryDocument, GalleryType, IMAGE (+4 more)

### Community 10 - "backend/src/constants/index.ts"
Cohesion: 0.15
Nodes (7): Gender, FEMALE, MALE, UpdatePersonDto, PersonService, Person, PersonSchema

### Community 11 - "ParentChildService"
Cohesion: 0.13
Nodes (7): UpdateParentChildDto, ParentChildModule, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, @nestjs/swagger

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.14
Nodes (9): @nestjs/jwt@12.0.5, AuthModule, LoginDto, JwtStrategy, GuestCode, GuestCodeSchema, @nestjs/config, @nestjs/jwt (+1 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 16 - "Person"
Cohesion: 0.23
Nodes (6): api, LoginResponse, baseUrl, parentChildService, PersonWithGenerations, js-cookie

### Community 17 - "backend/package.json"
Cohesion: 0.11
Nodes (17): author, description, eslint-config-prettier@9.1.2, ts-jest@29.4.15, @types/multer@2.3.0, @typescript-eslint/eslint-plugin@8.74.0, engines, node (+9 more)

### Community 18 - "EventService"
Cohesion: 0.06
Nodes (23): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START, UpdateEventDto, EventController (+15 more)

### Community 19 - "FamilyTreeFlow.tsx"
Cohesion: 0.26
Nodes (11): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport(), RelationshipNode (+3 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "mongoose"
Cohesion: 0.19
Nodes (7): UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseModule, SpouseService, mongoose

### Community 24 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 25 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0 (+23 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "Person"
Cohesion: 0.20
Nodes (14): AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps, SpouseFormProps (+6 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.06
Nodes (42): nextConfig, next@16.4.6, PersonsPage(), LoadingOverlay(), LoadingOverlayProps, useFamilyData(), GalleryImage, AdminGalleryAsset (+34 more)

### Community 29 - "Root.tsx"
Cohesion: 0.22
Nodes (10): Home(), AddPersonButton(), AddPersonButtonProps, TopBar(), TopBarProps, Action, initialState, reducer() (+2 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.10
Nodes (12): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, CreateEventDto (+4 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.11
Nodes (21): @xyflow/react@12.4.3, DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, RelationshipNodeProps (+13 more)

### Community 34 - "EventsView.tsx"
Cohesion: 0.23
Nodes (11): DAYS, daysUntilLabel(), EventCard(), EventKind, formatSolar(), getWeekdayLabel(), KIND_STYLES, KindStyle (+3 more)

### Community 36 - "GalleryManagement.tsx"
Cohesion: 0.18
Nodes (14): GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent(), DialogDescription() (+6 more)

### Community 37 - "WorkspaceShell.tsx"
Cohesion: 0.14
Nodes (21): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+13 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, tw-animate-css@^1.4.0, @types/node@26.6.11, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.06
Nodes (13): @nestjs/testing@12.6.3, AccountType, GITHUB, GOOGLE, NORMAL, GuestCodeDocument, CreateUserDto, UpdateUserDto (+5 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, lucide-react@^1.86.0, lunar-javascript@1.7.8 (+10 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 44 - "@nestjs/mongoose"
Cohesion: 0.20
Nodes (6): GalleryModule, Gallery, GallerySchema, UserSchema, UserModule, @nestjs/mongoose

### Community 46 - "Input"
Cohesion: 0.17
Nodes (14): GuestLoginPage(), LoginPage(), DateInput(), Gallery(), GalleryProps, RelationshipDetailModal(), Input(), UserMenuProps (+6 more)

### Community 47 - "PersonDetailModal.tsx"
Cohesion: 0.18
Nodes (18): AddChildModalProps, AddPersonModalProps, Modal(), ModalProps, Textarea(), Gender, FEMALE, MALE (+10 more)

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
Cohesion: 0.08
Nodes (25): devDependencies, eslint@^8.42.0, eslint-plugin-prettier@5.5.7, @nestjs/schematics@12.0.17, prettier@3.10.1, source-map-support@^0.5.21, supertest@7.3.2, ts-loader@9.6.2 (+17 more)

### Community 55 - "GalleryService"
Cohesion: 0.16
Nodes (3): CloudinaryService, GalleryService, numberOrZero()

### Community 56 - "AppService"
Cohesion: 0.13
Nodes (7): AppController, AppModule, AppService, EventModule, PersonModule, @nestjs/common, @nestjs/core

### Community 58 - "Root.tsx"
Cohesion: 0.52
Nodes (6): AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals()

### Community 63 - "SelectContent"
Cohesion: 0.13
Nodes (16): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), PersonForm(), PersonListView(), Checkbox() (+8 more)

### Community 64 - "PersonListView.tsx"
Cohesion: 0.19
Nodes (10): PAGE_SIZE_OPTIONS, PageSize, SpouseForm(), Avatar_Female, Avatar_Male, LOGO_APP, GenderValue, getGenderText() (+2 more)

### Community 65 - "Button"
Cohesion: 0.15
Nodes (10): ConfirmDialog(), ConfirmDialogProps, normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption, SearchBar(), SearchBarProps (+2 more)

### Community 73 - "positionCalculator.ts"
Cohesion: 0.30
Nodes (10): HORIZONTAL_GAP, buildChildrenByParentMap(), buildGen(), calculateLayout(), LayoutNode, LayoutSpouse, PositionMaps, getChildId() (+2 more)

### Community 76 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 77 - "formatDateDdMmYyyy"
Cohesion: 0.22
Nodes (11): handleChange(), DateInputProps, DaysLabel(), GioBellIcon(), typeLabel(), getSpouseLabel(), getBirthDate(), DateValue (+3 more)

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `DAY_OF`, `ONE_DAY`, `ONE_MONTH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 483 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `AppService` to `@nestjs/common`, `gallery.service.ts`, `backend/src/constants/index.ts`, `ParentChildService`, `@nestjs/mongoose`, `auth.module.ts`, `user.service.ts`, `backend/package.json`, `cloudinary.service.ts`, `mongoose`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `DAY_OF` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `AuthService` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `gallery.service.ts`, `backend/src/constants/index.ts`, `ParentChildService`, `user.service.ts`, `auth.module.ts`, `backend/package.json`, `mongoose`, `AppService`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `AuthService` to `CreatePersonDto`, `mongoose`, `@nestjs/common`, `ParentChildService`, `gallery.service.ts`, `backend/src/constants/index.ts`, `ParentChildService`, `user.service.ts`, `auth.module.ts`, `EventService`, `Roles`, `mongoose`, `event.service.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._