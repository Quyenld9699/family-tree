# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 186 files · ~86,337 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1402 nodes · 3478 edges · 79 communities (52 shown, 27 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e19ee9fe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Input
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
- Person
- devDependencies
- eventOccurrence.ts
- PersonsView.tsx
- GalleryController
- compilerOptions
- LunarInstance
- ParentChildService
- user.service.ts
- dependencies
- error.ts
- person.service.ts
- route.ts
- AppService
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- react
- export-data.js
- positionCalculator.ts
- @types/passport-jwt@4.0.2
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- PersonDetailModal
- FamilyTreeFlow.tsx
- AddChildModal.tsx
- nest-cli.json
- eslint.config.mjs
- Button
- AdminGalleryQueryDto
- scripts
- frontend/package.json
- backend/package.json
- GalleryService
- EventsView
- AuthService
- AddSpouseModal
- vercel.json
- postcss.config.mjs
- OptimizeGalleryImageDto
- @nestjs/schematics@12.0.17
- source-map-support@^0.5.21
- RootModals.tsx
- Lunar
- Solar
- ts-loader@9.6.2
- @types/express@5.0.6
- @types/jest@29.5.14
- personService.ts
- class-variance-authority
- @xyflow/react
- eslint-config-prettier@^10.1.9
- tw-animate-css@^1.4.0
- @types/react-dom@19.3.0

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
- `AddPersonModal()` --calls--> `SelectValue()`  [EXTRACTED]
  frontend/src/components/AddPersonModal/AddPersonModal.tsx → frontend/src/components/ui/select.tsx
- `AddSpouseModal()` --calls--> `SelectValue()`  [EXTRACTED]
  frontend/src/components/AddSpouseModal/AddSpouseModal.tsx → frontend/src/components/ui/select.tsx
- `GuestCodeModal()` --calls--> `SelectValue()`  [EXTRACTED]
  frontend/src/components/GuestCodeModal/GuestCodeModal.tsx → frontend/src/components/ui/select.tsx

## Import Cycles
- None detected.

## Communities (79 total, 27 thin omitted)

### Community 0 - "Input"
Cohesion: 0.23
Nodes (13): DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, getSpouseLabel(), getBirthDate(), RelationshipDetailModal() (+5 more)

### Community 2 - "app.module.ts"
Cohesion: 0.12
Nodes (9): AppModule, AuthModule, GalleryModule, PersonModule, SpouseModule, express, @nestjs/config, @nestjs/core (+1 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.05
Nodes (62): @base-ui/react@^1.9.0, Home(), AddPersonButton(), AddPersonButtonProps, DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel() (+54 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (49): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+41 more)

### Community 5 - "CreatePersonDto"
Cohesion: 0.06
Nodes (5): DateParts, solarToLunarParts(), CreatePersonDto, PersonController, PersonService

### Community 7 - "backend/src/constants/index.ts"
Cohesion: 0.28
Nodes (11): Roles(), ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+3 more)

### Community 8 - "ParentChildService"
Cohesion: 0.10
Nodes (3): CreateParentChildDto, UpdateParentChildDto, ParentChildController

### Community 9 - "gallery.service.ts"
Cohesion: 0.14
Nodes (12): CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, GalleryAdminAsset, GalleryCursor, GroupedGalleryAsset, GalleryDocument, GallerySchema (+4 more)

### Community 10 - "spouse.controller.ts"
Cohesion: 0.11
Nodes (6): CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService

### Community 11 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "@nestjs/mongoose"
Cohesion: 0.20
Nodes (13): AuthSession, AuthSessionDocument, AuthSessionSchema, GuestCode, GuestCodeDocument, GuestCodeSchema, GuestLoginAttempt, GuestLoginAttemptDocument (+5 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "nodeRenderer.ts"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 16 - "Person"
Cohesion: 0.20
Nodes (13): AddSpouseModalProps, FamilyTreeFlowProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps, SpouseFormProps, Person (+5 more)

### Community 17 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, prettier@3.10.1, supertest@7.3.2, tsconfig-paths@^4.2.0 (+18 more)

### Community 18 - "eventOccurrence.ts"
Cohesion: 0.08
Nodes (19): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START, EventController, addDays() (+11 more)

### Community 19 - "PersonsView.tsx"
Cohesion: 0.12
Nodes (25): PersonsPage(), LoadingOverlay(), LoadingOverlayProps, useFamilyData(), Pagination(), PaginationProps, PersonList(), PersonListProps (+17 more)

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "ParentChildService"
Cohesion: 0.16
Nodes (5): ParentChildModule, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 24 - "user.service.ts"
Cohesion: 0.13
Nodes (9): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, User, UserSchema, UserModule (+1 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.14.1, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0 (+22 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "person.service.ts"
Cohesion: 0.21
Nodes (6): Gender, FEMALE, MALE, UpdatePersonDto, class-transformer, class-validator

### Community 28 - "route.ts"
Cohesion: 0.67
Nodes (3): backendBaseUrl, cookieOptions(), POST()

### Community 29 - "AppService"
Cohesion: 0.12
Nodes (5): AppController, AppService, JwtStrategy, CloudinaryModule, CloudinaryProvider

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.08
Nodes (17): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, CreateEventDto (+9 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.09
Nodes (29): DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), PAGE_SIZE_OPTIONS, PageSize, PersonNode, PersonNodeProps, TPersionNode (+21 more)

### Community 34 - "react"
Cohesion: 0.19
Nodes (10): AddPersonModal(), handleClose(), resetForm(), AddPersonModalProps, PersonForm(), Checkbox(), Textarea(), cn (+2 more)

### Community 36 - "positionCalculator.ts"
Cohesion: 0.19
Nodes (15): HORIZONTAL_GAP, buildGen(), renderPerson(), renderSpouseRelationship(), applyLayout(), calculateLayout(), LayoutNode, LayoutSpouse (+7 more)

### Community 38 - "AuthService"
Cohesion: 0.18
Nodes (3): refreshAccessToken(), setAccessToken(), AuthService

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/node@26.6.11, @types/react@19.3.3 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.09
Nodes (5): UpdateUserDto, UserDocument, UserController, UserService, @nestjs/testing

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0, lunar-javascript@1.7.8, next@16.4.6 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 46 - "FamilyTreeFlow.tsx"
Cohesion: 0.26
Nodes (11): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport(), RelationshipNode (+3 more)

### Community 47 - "AddChildModal.tsx"
Cohesion: 0.11
Nodes (26): AddChildModal(), AddChildModalProps, Modal(), ModalProps, ParentChildForm(), PersonListView(), SearchBar(), SearchBarProps (+18 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "Button"
Cohesion: 0.10
Nodes (25): nextConfig, GuestLoginPage(), LoginPage(), ConfirmDialog(), ConfirmDialogProps, normalizeSearch(), TreePersonFinder(), TreePersonFinderProps (+17 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): axios@1.21.1, react-dom@19.3.1, @types/jwt-decode@^2.2.1, engines, node, name, private, version (+3 more)

### Community 54 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, eslint@^8.42.0, eslint-config-prettier@9.1.2, ts-jest@29.4.15, ts-node@^10.9.1, typescript@6.0.3, engines (+11 more)

### Community 55 - "GalleryService"
Cohesion: 0.19
Nodes (4): CloudinaryService, escapeRegex(), GalleryService, numberOrZero()

### Community 56 - "EventsView"
Cohesion: 0.36
Nodes (7): EventsPage(), EventsView(), handleRefresh(), handleToggle(), refresh(), requestDelete(), requestSyncAll()

### Community 58 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 65 - "RootModals.tsx"
Cohesion: 0.52
Nodes (6): AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal, RootModals()

### Community 73 - "personService.ts"
Cohesion: 0.14
Nodes (13): ParentChildFormProps, api, getAccessToken(), RetriableRequestConfig, LoginResponse, baseUrl, FamilyEdge, FamilyNode (+5 more)

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `DAY_OF`, `ONE_DAY`, `ONE_MONTH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 482 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `backend/src/constants/index.ts` to `app.module.ts`, `gallery.service.ts`, `spouse.controller.ts`, `@nestjs/mongoose`, `backend/package.json`, `ParentChildService`, `user.service.ts`, `dependencies`, `error.ts`, `person.service.ts`, `AppService`, `event.service.ts`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `DAY_OF` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `app.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11594202898550725 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `backend/src/constants/index.ts` to `AuthController`, `CreatePersonDto`, `mongoose`, `ParentChildService`, `user.service.ts`, `spouse.controller.ts`, `Param`, `eventOccurrence.ts`, `GalleryController`, `.uploadFile`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.050156739811912224 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `app.module.ts`, `gallery.service.ts`, `spouse.controller.ts`, `backend/package.json`, `ParentChildService`, `user.service.ts`, `dependencies`, `person.service.ts`, `event.service.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0567287784679089 - nodes in this community are weakly interconnected._