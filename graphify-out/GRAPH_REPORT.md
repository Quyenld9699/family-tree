# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 186 files · ~86,201 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1400 nodes · 3471 edges · 70 communities (44 shown, 26 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `498ef321`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PersonDetailModal.tsx
- AuthController
- app.module.ts
- sidebar.tsx
- GalleryManagement.tsx
- CreatePersonDto
- mongoose
- backend/src/constants/index.ts
- ParentChildService
- gallery.service.ts
- spouse.controller.ts
- layout.tsx
- components.json
- @nestjs/mongoose
- compilerOptions
- nodeRenderer.ts
- lucide-react
- backend/package.json
- EventController
- PersonsView.tsx
- GalleryController
- compilerOptions
- LunarInstance
- ParentChildService
- eventOccurrence.ts
- dependencies
- error.ts
- class-validator
- next
- @nestjs/cli@12.0.15
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- TreePersonFinder.tsx
- export-data.js
- event.controller.ts
- @types/passport-jwt@4.0.2
- authService.ts
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- @typescript-eslint/eslint-plugin@8.74.0
- PersonDetailModal
- js-cookie@3.0.8
- AddChildModal.tsx
- nest-cli.json
- eslint.config.mjs
- EventsView.tsx
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AuthService
- vercel.json
- EventService
- postcss.config.mjs
- OptimizeGalleryImageDto
- RootModals.tsx
- Lunar
- Solar
- eslint-plugin-prettier@5.5.7
- personService.ts
- jest@29.7.0
- lunarParts.ts
- ts-jest@29.4.15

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
- `User` --references--> `UserRoles`  [EXTRACTED]
  backend/src/modules/user/schemas/user.schema.ts → backend/src/constants/index.ts
- `CreateUserDto` --references--> `UserRoles`  [EXTRACTED]
  backend/src/modules/user/dto/create-user.dto.ts → backend/src/constants/index.ts
- `CreatePersonDto` --references--> `Gender`  [EXTRACTED]
  backend/src/modules/person/dto/create-person.dto.ts → backend/src/constants/index.ts
- `CreateEventDto` --references--> `EventCalendar`  [EXTRACTED]
  backend/src/modules/event/dto/create-event.dto.ts → backend/src/modules/event/constants.ts

## Import Cycles
- None detected.

## Communities (70 total, 26 thin omitted)

### Community 0 - "PersonDetailModal.tsx"
Cohesion: 0.15
Nodes (29): AddChildModalProps, AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, Modal() (+21 more)

### Community 2 - "app.module.ts"
Cohesion: 0.09
Nodes (10): AppController, AppModule, AppService, AuthModule, GalleryModule, ParentChildModule, PersonModule, express (+2 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.08
Nodes (41): AddPersonButton(), AddPersonButtonProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), Separator(), SidebarContent() (+33 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (50): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+42 more)

### Community 7 - "backend/src/constants/index.ts"
Cohesion: 0.15
Nodes (17): ROLES_KEY, RolesGuard, Gender, FEMALE, MALE, UserRoles, ADMIN, EDITOR (+9 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.10
Nodes (16): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryService, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset (+8 more)

### Community 10 - "spouse.controller.ts"
Cohesion: 0.12
Nodes (7): CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseModule, SpouseService

### Community 11 - "layout.tsx"
Cohesion: 0.16
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.14
Nodes (16): JwtStrategy, AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode, GuestCodeDocument, GuestCodeSchema, GuestLoginAttempt (+8 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "nodeRenderer.ts"
Cohesion: 0.14
Nodes (21): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, HORIZONTAL_GAP, OFFSET_PERSON (+13 more)

### Community 16 - "lucide-react"
Cohesion: 0.11
Nodes (20): GuestLoginPage(), LoginPage(), Home(), LoadingOverlay(), LoadingOverlayProps, SetWorkspaceHeaderSlots, useWorkspaceHeaderSlots(), WorkspaceHeaderContext (+12 more)

### Community 17 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, prettier@3.10.1, tsconfig-paths@^4.2.0, @types/bcrypt@^6.0.0, @types/node@26.6.11, @types/supertest@7.2.1, engines (+11 more)

### Community 19 - "PersonsView.tsx"
Cohesion: 0.11
Nodes (29): PersonsPage(), AddSpouseModalProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, Avatar_Female, Avatar_Male, LOGO_APP (+21 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "ParentChildService"
Cohesion: 0.10
Nodes (6): UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, PersonService

### Community 24 - "eventOccurrence.ts"
Cohesion: 0.15
Nodes (18): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START, addDays(), daysUntil() (+10 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, bcrypt@^6.0.0, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1 (+19 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "class-validator"
Cohesion: 0.22
Nodes (5): class-transformer@^0.5.1, class-validator@^0.14.1, LoginDto, class-transformer, class-validator

### Community 28 - "next"
Cohesion: 0.29
Nodes (6): nextConfig, next@16.4.6, backendBaseUrl, cookieOptions(), POST(), next

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.14
Nodes (12): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, UpdateEventDto (+4 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.11
Nodes (21): @xyflow/react@12.4.3, DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, RelationshipNodeProps (+13 more)

### Community 34 - "TreePersonFinder.tsx"
Cohesion: 0.40
Nodes (4): normalizeSearch(), TreePersonFinder(), TreePersonFinderProps, TreePersonOption

### Community 38 - "authService.ts"
Cohesion: 0.07
Nodes (24): EventsPage(), UserMenuProps, AuthContextType, useEvents(), getAccessToken(), refreshAccessToken(), RetriableRequestConfig, setAccessToken() (+16 more)

### Community 39 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint@^10.16.0, eslint-config-prettier@^10.1.9, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/node@26.6.11 (+11 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.06
Nodes (14): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, UpdateUserDto, User, UserDocument (+6 more)

### Community 42 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, axios@1.21.1, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, jwt-decode@4.0.0, lucide-react@^1.86.0 (+13 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 47 - "AddChildModal.tsx"
Cohesion: 0.08
Nodes (30): AddChildModal(), AddPersonModal(), handleClose(), resetForm(), AddSpouseModal(), handleSubmit(), validateOrder(), ParentChildForm() (+22 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "EventsView.tsx"
Cohesion: 0.18
Nodes (13): ConfirmDialog(), ConfirmDialogProps, DAYS, daysUntilLabel(), EventCard(), EventKind, formatSolar(), getWeekdayLabel() (+5 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.14
Nodes (13): lunar-javascript@1.7.8, postcss@8.5.34, tw-animate-css@^1.4.0, typescript@6.0.3, engines, node, lunar-javascript, typescript (+5 more)

### Community 54 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3, source-map-support@^0.5.21, supertest@7.3.2, ts-loader@9.6.2 (+18 more)

### Community 55 - "GalleryService"
Cohesion: 0.15
Nodes (3): AdminGalleryQueryDto, GalleryService, numberOrZero()

### Community 65 - "RootModals.tsx"
Cohesion: 0.52
Nodes (6): AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals()

### Community 73 - "personService.ts"
Cohesion: 0.10
Nodes (33): FamilyTreeFlow(), FamilyTreeFlowProps, getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport() (+25 more)

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `FEMALE`, `MALE`, `BAD_REQUEST` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 482 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `backend/src/constants/index.ts` to `app.module.ts`, `gallery.service.ts`, `spouse.controller.ts`, `user.service.ts`, `@nestjs/mongoose`, `backend/package.json`, `ParentChildService`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `FEMALE` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `PersonDetailModal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14901960784313725 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `app.module.ts`, `backend/src/constants/index.ts`, `gallery.service.ts`, `spouse.controller.ts`, `user.service.ts`, `backend/package.json`, `ParentChildService`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `app.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09274193548387097 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `@nestjs/mongoose` to `export-data.js`, `backend/src/constants/index.ts`, `gallery.service.ts`, `spouse.controller.ts`, `user.service.ts`, `backend/package.json`, `ParentChildService`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07667900581702802 - nodes in this community are weakly interconnected._