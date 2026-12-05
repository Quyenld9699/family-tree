# Graph Report - family-tree  (2026-12-05)

## Corpus Check
- 193 files · ~89,127 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1458 nodes · 3590 edges · 80 communities (47 shown, 33 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01c0a0d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- select.tsx
- Person
- event.service.ts
- personService.ts
- GalleryManagement.tsx
- CreatePersonDto
- SpouseController
- AuthService
- ParentChildService
- gallery.service.ts
- mongoose
- layout.tsx
- components.json
- @nestjs/mongoose
- compilerOptions
- positionCalculator.ts
- nodeRenderer.ts
- devDependencies
- Roles
- PersonsView.tsx
- GalleryController
- compilerOptions
- LunarInstance
- backend/package.json
- PersonNode.tsx
- dependencies
- Button
- PersonDetailModal.tsx
- frontend/package.json
- sidebar.tsx
- scripts
- EventCalendar
- Solar
- EventsView.tsx
- CloudinaryService
- export-data.js
- backend/src/constants/index.ts
- PersonDetailModal
- authService.ts
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- class-variance-authority
- SpouseForm.tsx
- Input
- eslint@^8.42.0
- nest-cli.json
- eslint.config.mjs
- @nestjs/schematics@12.0.17
- app.module.ts
- scripts
- @types/express@5.0.6
- eventOccurrence.ts
- GalleryService
- spouse.controller.ts
- @types/passport-jwt@4.0.2
- eslint-config-prettier@^10.1.9
- vercel.json
- tw-animate-css@^1.4.0
- postcss.config.mjs
- OptimizeGalleryImageDto
- CreateEventDto
- cloudinary.module.ts
- Lunar
- Solar
- ReturnStatusCode
- source-map-support@^0.5.21
- ts-jest@29.4.15
- FamilyTreeFlow.tsx
- AdminGalleryQueryDto
- EventService
- EventTrigger
- TelegramService
- js-cookie@3.0.8
- @types/react-dom@19.3.0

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
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `CreatePersonDto` --references--> `Gender`  [EXTRACTED]
  backend/src/modules/person/dto/create-person.dto.ts → backend/src/constants/index.ts

## Import Cycles
- None detected.

## Communities (80 total, 33 thin omitted)

### Community 0 - "select.tsx"
Cohesion: 0.11
Nodes (21): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), getSpouseLabel(), PersonForm(), PAGE_SIZE_OPTIONS (+13 more)

### Community 1 - "Person"
Cohesion: 0.13
Nodes (25): Home(), AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps (+17 more)

### Community 2 - "event.service.ts"
Cohesion: 0.14
Nodes (10): Gender, FEMALE, MALE, EventModule, GallerySchema, UpdatePersonDto, PersonService, Person (+2 more)

### Community 3 - "personService.ts"
Cohesion: 0.21
Nodes (8): api, authService, FamilyEdge, FamilyNode, ParentChild, parentChildService, PersonWithGenerations, Spouse

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (49): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+41 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (13): CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset, GalleryCursor, GroupedGalleryAsset, Gallery (+5 more)

### Community 10 - "mongoose"
Cohesion: 0.15
Nodes (6): UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, mongoose

### Community 11 - "layout.tsx"
Cohesion: 0.06
Nodes (34): nextConfig, next@16.4.6, next-themes@^0.4.6, accessLifetime(), BackendAuthPayload, backendBaseUrl, clearAuthCookies(), cookieOptions() (+26 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.10
Nodes (15): LoginDto, JwtStrategy, AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode, GuestCodeDocument, GuestCodeSchema (+7 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "positionCalculator.ts"
Cohesion: 0.19
Nodes (15): HORIZONTAL_GAP, buildGen(), renderPerson(), renderSpouseRelationship(), applyLayout(), calculateLayout(), LayoutNode, LayoutSpouse (+7 more)

### Community 16 - "nodeRenderer.ts"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 17 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, eslint-config-prettier@9.1.2, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, prettier@3.10.1, ts-loader@9.6.2, tsconfig-paths@^4.2.0 (+18 more)

### Community 19 - "PersonsView.tsx"
Cohesion: 0.13
Nodes (24): PersonsPage(), LoadingOverlay(), LoadingOverlayProps, useFamilyData(), Pagination(), PaginationProps, PersonList(), PersonListProps (+16 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, eslint-plugin-prettier@5.5.7, supertest@7.3.2, ts-node@^10.9.1, @types/jest@29.5.14, @types/supertest@7.2.1, engines (+11 more)

### Community 24 - "PersonNode.tsx"
Cohesion: 0.07
Nodes (30): DateParts, solarToLunarParts(), @xyflow/react@12.4.3, DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), handleExport(), PersonNode (+22 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0 (+21 more)

### Community 26 - "Button"
Cohesion: 0.21
Nodes (9): ConfirmDialog(), ConfirmDialogProps, SearchBar(), SearchBarProps, Button(), buttonVariants, FloatingControls(), FloatingControlsProps (+1 more)

### Community 27 - "PersonDetailModal.tsx"
Cohesion: 0.18
Nodes (22): AddChildModalProps, AddPersonModalProps, handleChange(), DateInputProps, GalleryProps, Modal(), ModalProps, Checkbox() (+14 more)

### Community 28 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): html-to-image@1.11.13, shadcn@^4.23.1, @types/react@19.3.3, engines, node, name, private, version (+3 more)

### Community 29 - "sidebar.tsx"
Cohesion: 0.06
Nodes (55): AddPersonButton(), AddPersonButtonProps, normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption, DaysLabel(), GioBellIcon() (+47 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "EventCalendar"
Cohesion: 0.17
Nodes (10): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+2 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "EventsView.tsx"
Cohesion: 0.13
Nodes (20): EventsPage(), useEvents(), eventService, DAYS, daysUntilLabel(), EventCard(), EventKind, EventsView() (+12 more)

### Community 36 - "backend/src/constants/index.ts"
Cohesion: 0.15
Nodes (10): ROLES_KEY, RolesGuard, UpdateEventDto, class-transformer, class-validator, express, @nestjs/common, @nestjs/core (+2 more)

### Community 38 - "authService.ts"
Cohesion: 0.08
Nodes (15): AuthSessionExpiredError, refreshAccessToken(), RetriableRequestConfig, SessionRefreshPayload, SessionUser, setSessionActive(), AuthActionResponse, AuthService (+7 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/node@26.6.11 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.06
Nodes (17): AccountType, GITHUB, GOOGLE, NORMAL, UserRoles, ADMIN, EDITOR, GUEST (+9 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, axios@1.21.1, @base-ui/react@^1.9.0, clsx@^2.1.1, cn@^0.5.2, jwt-decode@4.0.0, lucide-react@^1.86.0, lunar-javascript@1.7.8 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 45 - "SpouseForm.tsx"
Cohesion: 0.18
Nodes (8): AddSpouseModal(), handleSubmit(), validateOrder(), SpouseForm(), GenderValue, getGenderText(), isFemale(), isMale()

### Community 46 - "Input"
Cohesion: 0.24
Nodes (8): GuestLoginPage(), LoginPage(), DateInput(), Gallery(), RelationshipDetailModal(), Input(), AuthContext, useAuth()

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 51 - "app.module.ts"
Cohesion: 0.11
Nodes (8): AppController, AppModule, AppService, AuthModule, GalleryModule, PersonModule, SpouseModule, UserModule

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 54 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 56 - "spouse.controller.ts"
Cohesion: 0.17
Nodes (6): ParentChildModule, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService

### Community 65 - "cloudinary.module.ts"
Cohesion: 0.40
Nodes (3): CloudinaryModule, CloudinaryProvider, cloudinary

### Community 70 - "ReturnStatusCode"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 80 - "FamilyTreeFlow.tsx"
Cohesion: 0.18
Nodes (15): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport(), TreeElementMap (+7 more)

### Community 87 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `FEMALE`, `MALE`, `LUNAR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 517 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `backend/src/constants/index.ts` to `cloudinary.module.ts`, `event.service.ts`, `ReturnStatusCode`, `gallery.service.ts`, `mongoose`, `user.service.ts`, `@nestjs/mongoose`, `app.module.ts`, `backend/package.json`, `spouse.controller.ts`, `dependencies`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `FEMALE` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `select.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1066066066066066 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `Roles` to `event.service.ts`, `backend/src/constants/index.ts`, `CreatePersonDto`, `SpouseController`, `AuthService`, `ParentChildService`, `user.service.ts`, `mongoose`, `@nestjs/mongoose`, `GalleryController`, `.optimizeAdminAsset`, `spouse.controller.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `Person` be split into smaller, more focused modules?**
  _Cohesion score 0.12807881773399016 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `event.service.ts` to `gallery.service.ts`, `mongoose`, `user.service.ts`, `@nestjs/mongoose`, `app.module.ts`, `backend/package.json`, `spouse.controller.ts`, `dependencies`, `EventCalendar`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `event.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._