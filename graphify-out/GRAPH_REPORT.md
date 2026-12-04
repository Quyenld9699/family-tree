# Graph Report - family-tree  (2026-12-04)

## Corpus Check
- 186 files · ~86,470 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1404 nodes · 3483 edges · 80 communities (57 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e8653daa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PersonDetailModal.tsx
- AuthController
- GalleryManagement
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- mongoose
- backend/src/constants/index.ts
- ParentChildService
- gallery.service.ts
- mongoose
- layout.tsx
- components.json
- @nestjs/mongoose
- compilerOptions
- nodeRenderer.ts
- Person
- devDependencies
- EventController
- PersonsView.tsx
- Roles
- compilerOptions
- LunarInstance
- WorkspaceShell.tsx
- eventOccurrence.ts
- dependencies
- error.ts
- class-validator
- route.ts
- AppService
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- Input
- export-data.js
- positionCalculator.ts
- Tooltip
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- GioBellIcon.tsx
- PersonDetailModal
- FamilyTreeFlow.tsx
- AddChildModal.tsx
- nest-cli.json
- eslint.config.mjs
- Button
- PersonList.tsx
- scripts
- frontend/package.json
- CreateEventDto
- GalleryService
- EventsView
- AuthService
- AddSpouseModal
- vercel.json
- AddChildModal.tsx
- postcss.config.mjs
- OptimizeGalleryImageDto
- galleryService.ts
- GalleryImageCard.tsx
- RootModals.tsx
- Lunar
- Solar
- ReturnStatusCode
- EventService
- EventTrigger
- personService.ts
- class-variance-authority
- frontend/src/constants/index.ts
- lunarParts.ts
- lunar-javascript@1.7.8
- @types/js-cookie@^3.0.6
- @types/node@26.6.11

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
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `User` --references--> `UserRoles`  [EXTRACTED]
  backend/src/modules/user/schemas/user.schema.ts → backend/src/constants/index.ts

## Import Cycles
- None detected.

## Communities (80 total, 23 thin omitted)

### Community 0 - "PersonDetailModal.tsx"
Cohesion: 0.17
Nodes (24): AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, Modal(), ModalProps (+16 more)

### Community 2 - "GalleryManagement"
Cohesion: 0.13
Nodes (16): GalleryPage(), Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+8 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.10
Nodes (13): @base-ui/react@^1.9.0, Separator(), SidebarContext, SidebarContextProps, SidebarInput(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarRail() (+5 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.14
Nodes (20): GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent(), DialogDescription() (+12 more)

### Community 5 - "CreatePersonDto"
Cohesion: 0.07
Nodes (3): CreatePersonDto, PersonController, PersonService

### Community 7 - "backend/src/constants/index.ts"
Cohesion: 0.28
Nodes (10): ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER, @nestjs/common (+2 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.09
Nodes (21): cloudinary@^2.8.0, CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryService, CloudinaryUsage, OptimizeImageOptions, GalleryModule (+13 more)

### Community 10 - "mongoose"
Cohesion: 0.06
Nodes (17): Gender, FEMALE, MALE, UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema (+9 more)

### Community 11 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.09
Nodes (20): AppModule, AuthModule, JwtStrategy, AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode, GuestCodeDocument (+12 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "nodeRenderer.ts"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 16 - "Person"
Cohesion: 0.16
Nodes (18): AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps, SpouseFormProps (+10 more)

### Community 17 - "devDependencies"
Cohesion: 0.04
Nodes (47): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3 (+39 more)

### Community 19 - "PersonsView.tsx"
Cohesion: 0.24
Nodes (11): PersonsPage(), LoadingOverlay(), LoadingOverlayProps, useFamilyData(), Pagination(), AddChildModal, AddPersonModal, AddSpouseModal (+3 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "WorkspaceShell.tsx"
Cohesion: 0.16
Nodes (20): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+12 more)

### Community 24 - "eventOccurrence.ts"
Cohesion: 0.22
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 25 - "dependencies"
Cohesion: 0.06
Nodes (40): author, dependencies, bcrypt@^6.0.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1 (+32 more)

### Community 26 - "error.ts"
Cohesion: 0.22
Nodes (4): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized

### Community 27 - "class-validator"
Cohesion: 0.22
Nodes (5): class-transformer@^0.5.1, class-validator@^0.14.1, LoginDto, class-transformer, class-validator

### Community 28 - "route.ts"
Cohesion: 0.67
Nodes (3): backendBaseUrl, cookieOptions(), POST()

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.16
Nodes (11): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+3 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.15
Nodes (14): DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, Avatar_Female, Avatar_Male (+6 more)

### Community 34 - "Input"
Cohesion: 0.18
Nodes (10): nextConfig, GuestLoginPage(), LoginPage(), normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption, Input() (+2 more)

### Community 36 - "positionCalculator.ts"
Cohesion: 0.19
Nodes (15): HORIZONTAL_GAP, buildGen(), renderPerson(), renderSpouseRelationship(), applyLayout(), calculateLayout(), LayoutNode, LayoutSpouse (+7 more)

### Community 37 - "Tooltip"
Cohesion: 0.27
Nodes (12): AddPersonButton(), AddPersonButtonProps, SidebarMenuButton(), Tooltip(), TooltipContent(), TooltipTrigger(), UserMenu(), UserMenuProps (+4 more)

### Community 38 - "AuthService"
Cohesion: 0.12
Nodes (9): api, AuthSessionExpiredError, getAccessToken(), refreshAccessToken(), RetriableRequestConfig, setAccessToken(), AuthService, LoginResponse (+1 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/jwt-decode@^2.2.1, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.06
Nodes (12): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, UpdateUserDto, User, UserDocument (+4 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, axios@1.21.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0, next@16.4.6 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 44 - "GioBellIcon.tsx"
Cohesion: 0.17
Nodes (12): DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), useEvents(), CreateEventInput, EventCalendar, EventNotification (+4 more)

### Community 46 - "FamilyTreeFlow.tsx"
Cohesion: 0.26
Nodes (11): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport(), RelationshipNode (+3 more)

### Community 47 - "AddChildModal.tsx"
Cohesion: 0.09
Nodes (25): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), getSpouseLabel(), PersonForm(), PAGE_SIZE_OPTIONS (+17 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "Button"
Cohesion: 0.12
Nodes (19): ConfirmDialog(), ConfirmDialogProps, Button(), buttonVariants, DAYS, daysUntilLabel(), EventCard(), EventKind (+11 more)

### Community 51 - "PersonList.tsx"
Cohesion: 0.23
Nodes (11): PersonList(), PersonListProps, ToolbarProps, extractId(), FilterMode, PAGE_SIZE_OPTIONS, PageSize, PersonListState (+3 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): shadcn@^4.23.1, eslint-config-prettier@^10.1.9, tw-animate-css@^1.4.0, engines, node, eslint-config-prettier, name, private (+3 more)

### Community 55 - "GalleryService"
Cohesion: 0.16
Nodes (3): AdminGalleryQueryDto, GalleryService, numberOrZero()

### Community 56 - "EventsView"
Cohesion: 0.36
Nodes (7): EventsPage(), EventsView(), handleRefresh(), handleToggle(), refresh(), requestDelete(), requestSyncAll()

### Community 58 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 60 - "AddChildModal.tsx"
Cohesion: 0.29
Nodes (6): AddChildModalProps, SpouseForm(), GenderValue, getGenderText(), isFemale(), isMale()

### Community 63 - "galleryService.ts"
Cohesion: 0.33
Nodes (8): GalleryImage, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary, GalleryMutationResult, OptimizeGalleryImageOptions

### Community 64 - "GalleryImageCard.tsx"
Cohesion: 0.27
Nodes (6): AdminGalleryAsset, cloudinaryImageUrl(), ThumbnailSize, formatBytes(), GalleryImageCard(), Props

### Community 65 - "RootModals.tsx"
Cohesion: 0.35
Nodes (8): Home(), AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals(), Root()

### Community 70 - "ReturnStatusCode"
Cohesion: 0.25
Nodes (8): ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST, NOT_ACTIVATE_ACCOUNT, NOT_FOUND, SUCCESS, UNAUTHORIZED

### Community 72 - "EventTrigger"
Cohesion: 0.33
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 73 - "personService.ts"
Cohesion: 0.25
Nodes (5): FamilyEdge, ParentChild, parentChildService, PersonWithGenerations, Spouse

### Community 75 - "frontend/src/constants/index.ts"
Cohesion: 0.19
Nodes (10): @xyflow/react@12.4.3, RelationshipNodeProps, TRelationshipNode, GenHeight, MALE_COLOR, PersonNodeHeight, PersonNodeWidth, RelationshipNodeSize (+2 more)

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `FEMALE`, `MALE`, `LUNAR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 483 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `backend/src/constants/index.ts` to `gallery.service.ts`, `mongoose`, `user.service.ts`, `@nestjs/mongoose`, `dependencies`, `error.ts`, `AppService`, `event.service.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `FEMALE` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `GalleryManagement` be split into smaller, more focused modules?**
  _Cohesion score 0.13405797101449277 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `user.service.ts`, `mongoose`, `gallery.service.ts`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09846153846153846 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `export-data.js`, `gallery.service.ts`, `user.service.ts`, `@nestjs/mongoose`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14245014245014245 - nodes in this community are weakly interconnected._