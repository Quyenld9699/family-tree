# Graph Report - family-tree  (2026-12-05)

## Corpus Check
- 192 files · ~88,226 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1450 nodes · 3559 edges · 76 communities (45 shown, 31 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `170026d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- select.tsx
- Person
- PersonService
- user.module.ts
- GalleryManagement.tsx
- CreatePersonDto
- SpouseController
- @nestjs/common
- ParentChildService
- gallery.service.ts
- eventOccurrence.ts
- layout.tsx
- components.json
- @nestjs/mongoose
- compilerOptions
- layout.tsx
- nodeRenderer.ts
- devDependencies
- EventController
- PersonsView.tsx
- GalleryController
- compilerOptions
- LunarInstance
- backend/package.json
- PersonNode.tsx
- dependencies
- sidebar.tsx
- gallery.schema.ts
- AuthProvider
- RootModals.tsx
- scripts
- event.service.ts
- Solar
- Button
- CloudinaryService
- export-data.js
- backend/src/constants/index.ts
- TelegramService
- authService.ts
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- eslint-plugin-prettier@5.5.7
- AddSpouseModal
- formatDateDdMmYyyy
- jest@29.7.0
- nest-cli.json
- eslint.config.mjs
- supertest
- AdminGalleryQueryDto
- scripts
- ts-loader@9.6.2
- CreateEventDto
- GalleryService
- spouse.controller.ts
- AuthService
- vercel.json
- @types/bcrypt@^6.0.0
- postcss.config.mjs
- @types/supertest@7.2.1
- OptimizeGalleryImageDto
- collectSelectItems
- Lunar
- Solar
- ReturnStatusCode
- EventService
- EventTrigger
- SearchBar
- lunarParts.ts
- @xyflow/react
- @types/express@5.0.6

## God Nodes (most connected - your core abstractions)
1. `Button()` - 66 edges
2. `react` - 42 edges
3. `Input()` - 39 edges
4. `Person` - 38 edges
5. `@nestjs/common` - 36 edges
6. `Roles()` - 35 edges
7. `lucide-react` - 32 edges
8. `GalleryManagement()` - 31 edges
9. `SelectContent()` - 29 edges
10. `formatDateDdMmYyyy()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `RelationshipDetailModalProps` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/components/RelationshipDetailModal/RelationshipDetailModal.tsx → frontend/src/services/spouseService.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `AddPersonModal()` --calls--> `DateInput()`  [EXTRACTED]
  frontend/src/components/AddPersonModal/AddPersonModal.tsx → frontend/src/components/DateInput/DateInput.tsx
- `AddPersonModal()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/components/AddPersonModal/AddPersonModal.tsx → frontend/src/components/ui/button.tsx

## Import Cycles
- None detected.

## Communities (76 total, 31 thin omitted)

### Community 0 - "select.tsx"
Cohesion: 0.11
Nodes (39): AddChildModal(), AddChildModalProps, AddPersonModal(), handleClose(), resetForm(), AddPersonModalProps, Modal(), ModalProps (+31 more)

### Community 1 - "Person"
Cohesion: 0.08
Nodes (48): Home(), AddSpouseModalProps, FamilyTreeFlow(), FamilyTreeFlowProps, getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes (+40 more)

### Community 3 - "user.module.ts"
Cohesion: 0.21
Nodes (7): AccountType, GITHUB, GOOGLE, NORMAL, User, UserSchema, UserModule

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (42): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+34 more)

### Community 7 - "@nestjs/common"
Cohesion: 0.09
Nodes (16): AppController, AppModule, AppService, Gender, FEMALE, MALE, EventModule, GalleryModule (+8 more)

### Community 8 - "ParentChildService"
Cohesion: 0.08
Nodes (7): CreateParentChildDto, UpdateParentChildDto, ParentChildController, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (15): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset, GalleryCursor (+7 more)

### Community 10 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 11 - "layout.tsx"
Cohesion: 0.10
Nodes (20): nextConfig, next@16.4.6, accessLifetime(), BackendAuthPayload, backendBaseUrl, clearAuthCookies(), cookieOptions(), POST() (+12 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.09
Nodes (19): express@5.3.0, AuthModule, LoginDto, JwtStrategy, AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode (+11 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "layout.tsx"
Cohesion: 0.18
Nodes (12): metadata, RootLayout(), viewport, Providers(), ThemeAwareToastContainer(), ThemeProvider(), KEYWORD, SITE_DESCRIPTION (+4 more)

### Community 16 - "nodeRenderer.ts"
Cohesion: 0.15
Nodes (20): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, HORIZONTAL_GAP, OFFSET_PERSON (+12 more)

### Community 17 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, @nestjs/cli@12.0.15, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3, prettier@3.10.1, ts-jest@29.4.15 (+16 more)

### Community 18 - "EventController"
Cohesion: 0.15
Nodes (3): Roles(), UpdateEventDto, EventController

### Community 19 - "PersonsView.tsx"
Cohesion: 0.15
Nodes (21): PersonsPage(), useFamilyData(), Pagination(), PaginationProps, PersonList(), PersonListProps, ToolbarProps, AddChildModal (+13 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, source-map-support@^0.5.21, tsconfig-paths@^4.2.0, @types/jest@29.5.14, @types/multer@2.3.0, typescript@6.0.3, engines (+11 more)

### Community 24 - "PersonNode.tsx"
Cohesion: 0.12
Nodes (19): DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, Avatar_Female, Avatar_Male (+11 more)

### Community 25 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, cloudinary@^2.8.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1, @nestjs/core@12.6.3, @nestjs/jwt@12.0.5 (+16 more)

### Community 26 - "sidebar.tsx"
Cohesion: 0.05
Nodes (59): AddPersonButton(), AddPersonButtonProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), ThemeToggle(), Separator() (+51 more)

### Community 29 - "RootModals.tsx"
Cohesion: 0.52
Nodes (6): AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals()

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.23
Nodes (10): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+2 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "Button"
Cohesion: 0.11
Nodes (24): GuestLoginPage(), LoginPage(), ConfirmDialog(), ConfirmDialogProps, normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption (+16 more)

### Community 36 - "backend/src/constants/index.ts"
Cohesion: 0.19
Nodes (9): @nestjs/platform-express@12.6.3, ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+1 more)

### Community 38 - "authService.ts"
Cohesion: 0.06
Nodes (26): axios@1.21.1, EventsPage(), useEvents(), AuthSessionExpiredError, refreshAccessToken(), RetriableRequestConfig, SessionRefreshPayload, SessionUser (+18 more)

### Community 39 - "devDependencies"
Cohesion: 0.09
Nodes (30): devDependencies, eslint@^10.16.0, eslint-config-prettier@^10.1.9, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, tw-animate-css@^1.4.0, @types/js-cookie@^3.0.6 (+22 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.07
Nodes (8): bcrypt@^6.0.0, CreateUserDto, UpdateUserDto, UserDocument, UserController, UserService, bcrypt, @nestjs/testing

### Community 42 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0 (+16 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 45 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 46 - "formatDateDdMmYyyy"
Cohesion: 0.09
Nodes (18): DateInput(), handleChange(), DateInputProps, RelationshipNodeRenderer(), Gallery(), GalleryProps, PersonDetailModal(), getBirthDate() (+10 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 56 - "spouse.controller.ts"
Cohesion: 0.13
Nodes (9): class-transformer@^0.5.1, class-validator@^0.14.1, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService, class-transformer (+1 more)

### Community 70 - "ReturnStatusCode"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 73 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 76 - "SearchBar"
Cohesion: 0.24
Nodes (5): LoadingOverlay(), LoadingOverlayProps, SearchBar(), FloatingControls(), FloatingControlsProps

### Community 80 - "@xyflow/react"
Cohesion: 0.40
Nodes (4): @xyflow/react@12.4.3, TreeBranchHighlight, TreeNodeData, @xyflow/react

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `GITHUB`, `GOOGLE`, `NORMAL` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `user.module.ts`, `backend/src/constants/index.ts`, `ReturnStatusCode`, `ParentChildService`, `gallery.service.ts`, `user.service.ts`, `@nestjs/mongoose`, `CreateEventDto`, `backend/package.json`, `spouse.controller.ts`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `GITHUB` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `select.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10912190963341858 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `EventController` to `CloudinaryService`, `backend/src/constants/index.ts`, `CreatePersonDto`, `SpouseController`, `@nestjs/common`, `ParentChildService`, `user.service.ts`, `@nestjs/mongoose`, `GalleryController`, `CreateEventDto`, `spouse.controller.ts`, `AuthService`, `.delete`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Person` be split into smaller, more focused modules?**
  _Cohesion score 0.07682177348551361 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `user.module.ts`, `@nestjs/common`, `ParentChildService`, `gallery.service.ts`, `user.service.ts`, `backend/package.json`, `spouse.controller.ts`, `dependencies`, `gallery.schema.ts`, `event.service.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06487434248977206 - nodes in this community are weakly interconnected._