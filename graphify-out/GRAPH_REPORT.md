# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 184 files · ~84,944 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1376 nodes · 3403 edges · 100 communities (59 shown, 41 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `817ff27e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout.tsx
- AuthController
- EventsView.tsx
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- mongoose
- backend/src/constants/index.ts
- ParentChildService
- gallery.service.ts
- positionCalculator.ts
- ParentChildService
- components.json
- @nestjs/mongoose
- compilerOptions
- nodeRenderer.ts
- WorkspaceShell.tsx
- backend/package.json
- EventController
- PersonsView.tsx
- Roles
- compilerOptions
- LunarInstance
- mongoose
- eventOccurrence.ts
- dependencies
- error.ts
- sheet.tsx
- PersonList.tsx
- Tooltip
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- Button
- export-data.js
- event.controller.ts
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- FamilyTreeFlow.tsx
- PersonDetailModal
- Input
- Person
- nest-cli.json
- eslint.config.mjs
- EventsView.tsx
- AppService
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- @nestjs/common
- AuthService
- EventsView
- vercel.json
- EventService
- postcss.config.mjs
- OptimizeGalleryImageDto
- SelectContent
- PersonNode.tsx
- galleryService.ts
- Lunar
- Solar
- EventTrigger
- @types/jest@29.5.14
- tailwind-merge@^3.7.3
- personService.ts
- @types/js-cookie@^3.0.6
- GalleryImageCard.tsx
- AddSpouseModal
- Root.tsx
- lunarParts.ts
- SpouseWithDetails
- jwt.strategy.ts
- TelegramService
- RootModals.tsx
- next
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
- eslint@^8.42.0
- eslint-config-prettier@9.1.2
- @nestjs/schematics@12.0.17
- prettier@3.10.1
- source-map-support@^0.5.21
- ts-node@^10.9.1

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
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `User` --references--> `AccountType`  [EXTRACTED]
  backend/src/modules/user/schemas/user.schema.ts → backend/src/constants/index.ts

## Import Cycles
- None detected.

## Communities (100 total, 41 thin omitted)

### Community 0 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 2 - "EventsView.tsx"
Cohesion: 0.20
Nodes (9): GioBellIconProps, useEvents(), CreateEventInput, EventCalendar, EventNotification, eventService, EventSourceType, EventTrigger (+1 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.13
Nodes (12): Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarRail(), SidebarSeparator() (+4 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.10
Nodes (27): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+19 more)

### Community 5 - "CreatePersonDto"
Cohesion: 0.08
Nodes (3): CreatePersonDto, PersonController, PersonService

### Community 7 - "backend/src/constants/index.ts"
Cohesion: 0.12
Nodes (14): ROLES_KEY, RolesGuard, AccountType, GITHUB, GOOGLE, NORMAL, UserRoles, ADMIN (+6 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (16): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryService, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset (+8 more)

### Community 10 - "positionCalculator.ts"
Cohesion: 0.19
Nodes (15): HORIZONTAL_GAP, buildGen(), renderPerson(), renderSpouseRelationship(), applyLayout(), calculateLayout(), LayoutNode, LayoutSpouse (+7 more)

### Community 11 - "ParentChildService"
Cohesion: 0.14
Nodes (5): UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.12
Nodes (17): AuthModule, GuestCode, GuestCodeDocument, GuestCodeSchema, GuestLoginAttempt, GuestLoginAttemptDocument, GuestLoginAttemptSchema, Gallery (+9 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "nodeRenderer.ts"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 16 - "WorkspaceShell.tsx"
Cohesion: 0.18
Nodes (18): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+10 more)

### Community 17 - "backend/package.json"
Cohesion: 0.09
Nodes (21): author, lunar-javascript@^1.7.7, passport@^0.7.0, reflect-metadata@^0.2.0, rxjs@^7.8.1, streamifier@^0.1.1, @types/streamifier@^0.1.2, description (+13 more)

### Community 19 - "PersonsView.tsx"
Cohesion: 0.24
Nodes (11): PersonsPage(), LoadingOverlay(), LoadingOverlayProps, Pagination(), PaginationProps, AddChildModal, AddPersonModal, AddSpouseModal (+3 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "mongoose"
Cohesion: 0.17
Nodes (5): UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService

### Community 24 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 25 - "dependencies"
Cohesion: 0.10
Nodes (19): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, mongoose@^8.10.0, @nestjs/common@12.6.3 (+11 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "sheet.tsx"
Cohesion: 0.26
Nodes (8): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar()

### Community 28 - "PersonList.tsx"
Cohesion: 0.23
Nodes (11): PersonList(), PersonListProps, ToolbarProps, extractId(), FilterMode, PAGE_SIZE_OPTIONS, PageSize, PersonListState (+3 more)

### Community 29 - "Tooltip"
Cohesion: 0.22
Nodes (14): AddPersonButton(), AddPersonButtonProps, DaysLabel(), GioBellIcon(), typeLabel(), Tooltip(), TooltipContent(), TooltipTrigger() (+6 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.19
Nodes (11): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, UpdateEventDto (+3 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.15
Nodes (14): @xyflow/react@12.4.3, RelationshipNodeProps, TRelationshipNode, Gender, FEMALE, MALE, GenHeight, MALE_COLOR (+6 more)

### Community 34 - "Button"
Cohesion: 0.13
Nodes (17): GuestLoginPage(), LoginPage(), ConfirmDialog(), ConfirmDialogProps, normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption (+9 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, tw-animate-css@^1.4.0, @types/node@26.6.11, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.09
Nodes (4): UpdateUserDto, UserController, UserService, @nestjs/testing

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, lucide-react@^1.86.0, lunar-javascript@1.7.8 (+10 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 44 - "FamilyTreeFlow.tsx"
Cohesion: 0.22
Nodes (13): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, PersonNodeRenderer(), RelationshipNodeRenderer(), subscribeToDesktopViewport() (+5 more)

### Community 46 - "Input"
Cohesion: 0.17
Nodes (19): AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, RelationshipDetailModal(), Checkbox() (+11 more)

### Community 47 - "Person"
Cohesion: 0.18
Nodes (15): AddChildModalProps, AddSpouseModalProps, Modal(), ModalProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, SpouseForm() (+7 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "EventsView.tsx"
Cohesion: 0.23
Nodes (11): DAYS, daysUntilLabel(), EventCard(), EventKind, formatSolar(), getWeekdayLabel(), KIND_STYLES, KindStyle (+3 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): jwt-decode@4.0.0, tailwindcss@^4.3.5, @types/jwt-decode@^2.2.1, engines, node, name, private, version (+3 more)

### Community 54 - "devDependencies"
Cohesion: 0.10
Nodes (20): devDependencies, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, supertest@7.3.2, ts-jest@29.4.15, ts-loader@9.6.2 (+12 more)

### Community 55 - "GalleryService"
Cohesion: 0.16
Nodes (3): AdminGalleryQueryDto, GalleryService, numberOrZero()

### Community 56 - "@nestjs/common"
Cohesion: 0.12
Nodes (15): AppModule, Gender, FEMALE, MALE, EventModule, GalleryModule, ParentChildModule, UpdatePersonDto (+7 more)

### Community 58 - "EventsView"
Cohesion: 0.36
Nodes (7): EventsPage(), EventsView(), handleRefresh(), handleToggle(), refresh(), requestDelete(), requestSyncAll()

### Community 63 - "SelectContent"
Cohesion: 0.11
Nodes (19): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), getSpouseLabel(), PersonForm(), PAGE_SIZE_OPTIONS (+11 more)

### Community 64 - "PersonNode.tsx"
Cohesion: 0.17
Nodes (11): DeceasedHalo(), DeceasedHaloProps, PersonNodeProps, TPersionNode, Avatar_Female, Avatar_Male, LOGO_APP, CAN_VI (+3 more)

### Community 65 - "galleryService.ts"
Cohesion: 0.33
Nodes (8): GalleryImage, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary, GalleryMutationResult, OptimizeGalleryImageOptions

### Community 70 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 73 - "personService.ts"
Cohesion: 0.18
Nodes (10): api, LoginResponse, baseUrl, FamilyEdge, FamilyNode, ParentChild, parentChildService, PersonWithGenerations (+2 more)

### Community 75 - "GalleryImageCard.tsx"
Cohesion: 0.27
Nodes (6): AdminGalleryAsset, cloudinaryImageUrl(), ThumbnailSize, formatBytes(), GalleryImageCard(), Props

### Community 76 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 77 - "Root.tsx"
Cohesion: 0.23
Nodes (10): Home(), useWorkspaceHeaderSlots(), useFamilyData(), FloatingControls(), Action, initialState, ModalState, reducer() (+2 more)

### Community 79 - "SpouseWithDetails"
Cohesion: 0.32
Nodes (7): FamilyTreeFlowProps, ParentChildFormProps, RelationshipDetailModalProps, SpouseFormProps, ParentChildWithDetails, SpouseWithDetails, RootModalsProps

### Community 80 - "jwt.strategy.ts"
Cohesion: 0.29
Nodes (3): passport-jwt@^4.0.1, JwtStrategy, passport-jwt

### Community 82 - "RootModals.tsx"
Cohesion: 0.52
Nodes (6): AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals()

### Community 83 - "next"
Cohesion: 0.50
Nodes (3): nextConfig, next@16.4.6, next

## Knowledge Gaps
- **32 isolated node(s):** `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST`, `NOT_ACTIVATE_ACCOUNT`, `NOT_FOUND` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 482 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `backend/src/constants/index.ts`, `gallery.service.ts`, `ParentChildService`, `@nestjs/mongoose`, `jwt.strategy.ts`, `backend/package.json`, `AppService`, `mongoose`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `gallery.service.ts`, `ParentChildService`, `backend/package.json`, `mongoose`, `@nestjs/common`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10384068278805121 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `@nestjs/mongoose` to `export-data.js`, `gallery.service.ts`, `ParentChildService`, `backend/package.json`, `mongoose`, `@nestjs/common`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `CreatePersonDto` be split into smaller, more focused modules?**
  _Cohesion score 0.07641196013289037 - nodes in this community are weakly interconnected._