# Graph Report - family-tree  (2026-12-04)

## Corpus Check
- 188 files · ~87,221 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1424 nodes · 3513 edges · 73 communities (45 shown, 28 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d95122d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SpouseForm.tsx
- AuthController
- mongoose
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- SpouseController
- ParentChildService
- ParentChildService
- gallery.service.ts
- eventOccurrence.ts
- layout.tsx
- components.json
- @nestjs/mongoose
- compilerOptions
- PersonDetailModal.tsx
- Person
- devDependencies
- EventController
- class-variance-authority
- Roles
- compilerOptions
- LunarInstance
- backend/package.json
- PersonsView.tsx
- dependencies
- lunar-javascript@1.7.8
- select.tsx
- Button
- AppService
- scripts
- event.service.ts
- Solar
- PersonDetailModal
- OptimizeGalleryImageDto
- export-data.js
- @nestjs/common
- TelegramService
- authService.ts
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- @nestjs/cli@12.0.15
- AddSpouseModal
- PersonListView.tsx
- Input
- nest-cli.json
- eslint.config.mjs
- eslint-plugin-prettier@5.5.7
- jest@29.7.0
- scripts
- frontend/package.json
- CreateEventDto
- GalleryService
- ts-jest@29.4.15
- AuthService
- @types/passport-jwt@4.0.2
- vercel.json
- @nestjs/common
- postcss.config.mjs
- @typescript-eslint/eslint-plugin@8.74.0
- shadcn@^4.23.1
- typescript@6.0.3
- Lunar
- Solar
- ReturnStatusCode
- EventService
- EventTrigger
- lunarParts.ts

## God Nodes (most connected - your core abstractions)
1. `Button()` - 64 edges
2. `react` - 42 edges
3. `Input()` - 39 edges
4. `Person` - 38 edges
5. `@nestjs/common` - 36 edges
6. `Roles()` - 35 edges
7. `GalleryManagement()` - 31 edges
8. `lucide-react` - 31 edges
9. `SelectContent()` - 29 edges
10. `formatDateDdMmYyyy()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `User` --references--> `UserRoles`  [EXTRACTED]
  backend/src/modules/user/schemas/user.schema.ts → backend/src/constants/index.ts
- `CreateUserDto` --references--> `UserRoles`  [EXTRACTED]
  backend/src/modules/user/dto/create-user.dto.ts → backend/src/constants/index.ts

## Import Cycles
- None detected.

## Communities (73 total, 28 thin omitted)

### Community 0 - "SpouseForm.tsx"
Cohesion: 0.13
Nodes (14): AddChildModal(), PersonListView(), getBirthDate(), SearchBar(), SearchBarProps, SpouseForm(), SelectItem(), SelectTrigger() (+6 more)

### Community 2 - "mongoose"
Cohesion: 0.11
Nodes (13): Gender, FEMALE, MALE, ParentChildDocument, ParentChildSchema, Person, Spouse, SpouseDocument (+5 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.06
Nodes (53): Home(), AddPersonButton(), AddPersonButtonProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), Separator() (+45 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (43): GalleryPage(), GuestCodeModal(), formatDate(), isExpired(), Dialog(), DialogContent(), DialogDescription(), DialogFooter() (+35 more)

### Community 5 - "CreatePersonDto"
Cohesion: 0.09
Nodes (3): CreatePersonDto, UpdatePersonDto, PersonController

### Community 6 - "SpouseController"
Cohesion: 0.10
Nodes (3): CreateSpouseDto, UpdateSpouseDto, SpouseController

### Community 7 - "ParentChildService"
Cohesion: 0.10
Nodes (3): ParentChildService, ParentChild, PersonService

### Community 8 - "ParentChildService"
Cohesion: 0.10
Nodes (3): CreateParentChildDto, UpdateParentChildDto, ParentChildController

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (15): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset, GalleryCursor (+7 more)

### Community 10 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 11 - "layout.tsx"
Cohesion: 0.06
Nodes (30): nextConfig, next@16.4.6, accessLifetime(), BackendAuthPayload, backendBaseUrl, clearAuthCookies(), cookieOptions(), POST() (+22 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.12
Nodes (16): JwtStrategy, AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode, GuestCodeDocument, GuestCodeSchema, GuestLoginAttempt (+8 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "PersonDetailModal.tsx"
Cohesion: 0.26
Nodes (11): AddChildModalProps, AddPersonModalProps, Modal(), ModalProps, PersonForm(), Checkbox(), Textarea(), personService (+3 more)

### Community 16 - "Person"
Cohesion: 0.05
Nodes (70): AddSpouseModalProps, FamilyTreeFlow(), FamilyTreeFlowProps, getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer() (+62 more)

### Community 17 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3, source-map-support@^0.5.21, supertest@7.3.2, ts-loader@9.6.2 (+18 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, prettier@3.10.1, tsconfig-paths@^4.2.0, @types/bcrypt@^6.0.0, @types/node@26.6.11, @types/supertest@7.2.1, engines (+11 more)

### Community 24 - "PersonsView.tsx"
Cohesion: 0.05
Nodes (49): @xyflow/react@12.4.3, PersonsPage(), DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), LoadingOverlay(), LoadingOverlayProps, PersonNode (+41 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3 (+19 more)

### Community 27 - "select.tsx"
Cohesion: 0.13
Nodes (13): AddPersonModal(), handleClose(), resetForm(), ParentChildForm(), getSpouseLabel(), collectSelectItems(), getTextLabel(), Select() (+5 more)

### Community 28 - "Button"
Cohesion: 0.16
Nodes (16): ConfirmDialog(), ConfirmDialogProps, Button(), buttonVariants, DAYS, daysUntilLabel(), EventCard(), EventKind (+8 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.19
Nodes (11): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, UpdateEventDto (+3 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 36 - "@nestjs/common"
Cohesion: 0.27
Nodes (10): Roles(), ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+2 more)

### Community 38 - "authService.ts"
Cohesion: 0.06
Nodes (26): EventsPage(), useEvents(), api, AuthSessionExpiredError, refreshAccessToken(), RetriableRequestConfig, SessionRefreshPayload, SessionUser (+18 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, tw-animate-css@^1.4.0, @types/jwt-decode@^2.2.1, @types/node@26.6.11 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.07
Nodes (12): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, UpdateUserDto, User, UserDocument (+4 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, axios@1.21.1, @base-ui/react@^1.9.0, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 45 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 46 - "PersonListView.tsx"
Cohesion: 0.38
Nodes (5): PAGE_SIZE_OPTIONS, PageSize, Avatar_Female, Avatar_Male, LOGO_APP

### Community 47 - "Input"
Cohesion: 0.13
Nodes (24): GuestLoginPage(), LoginPage(), DateInput(), handleChange(), DateInputProps, TreePersonFinderProps, TreePersonOption, Gallery() (+16 more)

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
Cohesion: 0.17
Nodes (11): eslint-config-prettier@^10.1.9, @types/js-cookie@^3.0.6, @types/react@19.3.3, engines, node, eslint-config-prettier, name, private (+3 more)

### Community 55 - "GalleryService"
Cohesion: 0.16
Nodes (3): AdminGalleryQueryDto, GalleryService, numberOrZero()

### Community 60 - "@nestjs/common"
Cohesion: 0.10
Nodes (15): express@5.3.0, @nestjs/platform-express@12.6.3, AppModule, AuthModule, EventModule, GalleryModule, ParentChildModule, PersonModule (+7 more)

### Community 70 - "ReturnStatusCode"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 73 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `FEMALE`, `MALE`, `LUNAR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 503 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `mongoose`, `@nestjs/common`, `ReturnStatusCode`, `gallery.service.ts`, `user.service.ts`, `@nestjs/mongoose`, `backend/package.json`, `dependencies`, `AppService`, `event.service.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `FEMALE` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `SpouseForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13054187192118227 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `mongoose`, `gallery.service.ts`, `user.service.ts`, `backend/package.json`, `dependencies`, `@nestjs/common`, `event.service.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.11379800853485064 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `export-data.js`, `gallery.service.ts`, `user.service.ts`, `@nestjs/mongoose`, `backend/package.json`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06140350877192982 - nodes in this community are weakly interconnected._