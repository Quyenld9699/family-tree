# Graph Report - family-tree  (2026-12-02)

## Corpus Check
- 160 files · ~66,258 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1131 nodes · 2525 edges · 65 communities (41 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5b158a26`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nodeRenderer.ts
- user.service.ts
- EventsView.tsx
- authService.ts
- react
- person.controller.ts
- SpouseController
- Roles
- ParentChildService
- gallery.module.ts
- EventController
- express
- PersonDetailModal.tsx
- dependencies
- compilerOptions
- AuthService
- personService.ts
- devDependencies
- eventOccurrence.ts
- @nestjs/common
- @nestjs/mongoose
- compilerOptions
- LunarInstance
- GalleryController
- layout.tsx
- backend/package.json
- error.ts
- Root.tsx
- PersonsView.tsx
- CreateEventDto
- scripts
- event.service.ts
- Solar
- ParentChildForm
- FloatingControls.tsx
- ts-node@^10.9.1
- EventService
- tsconfig-paths@^4.2.0
- AuthService
- frontend/package.json
- jest
- user.module.ts
- dependencies
- mongodb
- export-data.js
- PersonDetailModal
- @types/jest@29.5.14
- AddSpouseModal
- nest-cli.json
- eslint.config.mjs
- @types/passport-jwt@4.0.2
- lunarParts.ts
- scripts
- ReturnStatusCode
- EventTrigger
- @types/supertest@7.2.1
- typescript
- vercel.json
- postcss.config.mjs
- @types/multer@2.3.0
- Lunar
- Solar
- TelegramService

## God Nodes (most connected - your core abstractions)
1. `Person` - 38 edges
2. `@nestjs/common` - 36 edges
3. `react` - 31 edges
4. `formatDateDdMmYyyy()` - 29 edges
5. `Roles()` - 29 edges
6. `SpouseWithDetails` - 26 edges
7. `@nestjs/mongoose` - 25 edges
8. `EventService` - 23 edges
9. `PersonDetailModal()` - 22 edges
10. `ParentChildService` - 21 edges

## Surprising Connections (you probably didn't know these)
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `eslint@^10.16.0` --declares--> `eslint`  [EXTRACTED]
  frontend/package.json → backend/package.json
- `lunar-javascript@1.7.8` --declares--> `lunar-javascript`  [EXTRACTED]
  frontend/package.json → backend/package.json

## Import Cycles
- None detected.

## Communities (65 total, 24 thin omitted)

### Community 0 - "nodeRenderer.ts"
Cohesion: 0.06
Nodes (56): @xyflow/react@12.4.3, FamilyTreeFlow(), PersonNode, PersonNodeProps, TPersionNode, RelationshipNode, RelationshipNodeProps, TRelationshipNode (+48 more)

### Community 1 - "user.service.ts"
Cohesion: 0.07
Nodes (6): CreateUserDto, UpdateUserDto, UserDocument, UserController, UserService, bcrypt

### Community 2 - "EventsView.tsx"
Cohesion: 0.06
Nodes (40): EventsPage(), ConfirmDialog(), ConfirmDialogProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), UserMenu() (+32 more)

### Community 3 - "authService.ts"
Cohesion: 0.36
Nodes (5): api, LoginResponse, baseUrl, GalleryImage, js-cookie

### Community 4 - "react"
Cohesion: 0.14
Nodes (22): AddChildModalProps, AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, GuestCode (+14 more)

### Community 5 - "person.controller.ts"
Cohesion: 0.06
Nodes (12): Gender, FEMALE, MALE, EventModule, EventSchema, CreatePersonDto, UpdatePersonDto, PersonController (+4 more)

### Community 6 - "SpouseController"
Cohesion: 0.07
Nodes (9): ParentChildModule, CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseController, SpouseModule (+1 more)

### Community 7 - "Roles"
Cohesion: 0.26
Nodes (11): Roles(), ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+3 more)

### Community 8 - "ParentChildService"
Cohesion: 0.07
Nodes (7): CreateParentChildDto, UpdateParentChildDto, ParentChildController, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 9 - "gallery.module.ts"
Cohesion: 0.09
Nodes (14): cloudinary@^2.8.0, CloudinaryModule, CloudinaryProvider, CloudinaryService, GalleryModule, GalleryService, Gallery, GalleryDocument (+6 more)

### Community 12 - "PersonDetailModal.tsx"
Cohesion: 0.18
Nodes (13): PAGE_SIZE_OPTIONS, PageSize, PersonListView(), getBirthDate(), SearchBarProps, Avatar_Female, Avatar_Male, LOGO_APP (+5 more)

### Community 13 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1, @nestjs/core@12.6.3 (+19 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 16 - "personService.ts"
Cohesion: 0.16
Nodes (16): AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, FamilyEdge, FamilyNode (+8 more)

### Community 17 - "devDependencies"
Cohesion: 0.09
Nodes (22): devDependencies, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/schematics@12.0.17, @nestjs/testing@12.6.3, prettier@3.10.1, ts-jest@29.4.15 (+14 more)

### Community 18 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 19 - "@nestjs/common"
Cohesion: 0.13
Nodes (7): AppController, AppModule, AppService, AuthModule, @nestjs/core, @nestjs/platform-express, @nestjs/testing

### Community 20 - "@nestjs/mongoose"
Cohesion: 0.14
Nodes (9): LoginDto, JwtStrategy, GuestCode, GuestCodeDocument, GuestCodeSchema, mongoose, @nestjs/config, @nestjs/jwt (+1 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 24 - "layout.tsx"
Cohesion: 0.15
Nodes (12): geistMono, geistSans, metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION (+4 more)

### Community 25 - "backend/package.json"
Cohesion: 0.12
Nodes (15): author, description, source-map-support@^0.5.21, supertest@7.3.2, @typescript-eslint/eslint-plugin@8.74.0, engines, node, license (+7 more)

### Community 26 - "error.ts"
Cohesion: 0.22
Nodes (4): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized

### Community 27 - "Root.tsx"
Cohesion: 0.09
Nodes (19): Home(), AddChildModal(), AddPersonModal(), handleClose(), resetForm(), GuestCodeModal(), formatDate(), RelationshipDetailModalProps (+11 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.12
Nodes (25): nextConfig, GuestLoginPage(), LoginPage(), PersonsPage(), AuthContext, useAuth(), Header(), HeaderProps (+17 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.20
Nodes (9): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, Event (+1 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 34 - "FloatingControls.tsx"
Cohesion: 0.20
Nodes (7): AddPersonButton(), AddPersonButtonProps, LoadingOverlay(), LoadingOverlayProps, SearchBar(), FloatingControls(), FloatingControlsProps

### Community 39 - "frontend/package.json"
Cohesion: 0.09
Nodes (27): eslint@^8.42.0, eslint-config-prettier@9.1.2, @types/node@26.6.11, eslint, eslint-config-prettier, @types/node, devDependencies, eslint@^10.16.0 (+19 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.module.ts"
Cohesion: 0.21
Nodes (7): AccountType, GITHUB, GOOGLE, NORMAL, User, UserSchema, UserModule

### Community 42 - "dependencies"
Cohesion: 0.13
Nodes (15): lunar-javascript@^1.7.7, lunar-javascript, dependencies, axios@1.21.1, js-cookie@3.0.8, jwt-decode@4.0.0, lunar-javascript@1.7.8, next@16.4.6 (+7 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 47 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "ReturnStatusCode"
Cohesion: 0.25
Nodes (8): ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST, NOT_ACTIVATE_ACCOUNT, NOT_FOUND, SUCCESS, UNAUTHORIZED

### Community 54 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 58 - "typescript"
Cohesion: 0.67
Nodes (3): typescript@6.0.3, typescript, typescript@6.0.3

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `FEMALE`, `MALE`, `LUNAR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 419 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `Roles` to `user.service.ts`, `person.controller.ts`, `SpouseController`, `ParentChildService`, `gallery.module.ts`, `user.module.ts`, `dependencies`, `@nestjs/common`, `@nestjs/mongoose`, `backend/package.json`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `FEMALE` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `nodeRenderer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06086956521739131 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `nodeRenderer.ts`, `EventsView.tsx`, `FloatingControls.tsx`, `frontend/package.json`, `dependencies`, `PersonDetailModal.tsx`, `personService.ts`, `Root.tsx`, `PersonsView.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `user.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07198228128460686 - nodes in this community are weakly interconnected._
- **Why does `next` connect `PersonsView.tsx` to `nodeRenderer.ts`, `EventsView.tsx`, `frontend/package.json`, `dependencies`, `PersonDetailModal.tsx`, `layout.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06485671191553545 - nodes in this community are weakly interconnected._