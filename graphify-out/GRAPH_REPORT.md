# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 178 files · ~83,982 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1332 nodes · 3060 edges · 91 communities (53 shown, 38 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9e661185`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nodeRenderer.ts
- AuthService
- EventsView.tsx
- sidebar.tsx
- GalleryManagement.tsx
- person.controller.ts
- SpouseController
- @nestjs/common
- ParentChildService
- gallery.service.ts
- ParentChildService
- app.module.ts
- components.json
- auth.module.ts
- compilerOptions
- person.service.ts
- personService.ts
- backend/package.json
- EventController
- app.module.ts
- Roles
- compilerOptions
- LunarInstance
- spouse.service.ts
- layout.tsx
- dependencies
- error.ts
- Root.tsx
- PersonsView.tsx
- PersonDetailModal
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- Button
- OptimizeGalleryImageDto
- GuestCodeModal.tsx
- AdminGalleryQueryDto
- AuthService
- devDependencies
- jest
- user.service.ts
- dependencies
- mongodb
- export-data.js
- Button
- genderUtils.ts
- AddSpouseModal
- nest-cli.json
- eslint.config.mjs
- lucide-react
- positionCalculator.ts
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AppService
- eventOccurrence.ts
- AddChildModal
- vercel.json
- SidebarContextProps
- postcss.config.mjs
- WorkspaceShell.tsx
- Person
- EventService
- prettier@3.10.1
- Lunar
- Solar
- CreateEventDto
- PersonListView.tsx
- galleryService.ts
- ReturnStatusCode
- FamilyTreeFlow.tsx
- @types/bcrypt@^6.0.0
- axios
- EventTrigger
- tailwind-merge@^3.7.3
- eslint-config-prettier@^10.1.9
- tw-animate-css@^1.4.0
- TelegramService
- GioBellIcon.tsx
- lunarParts.ts
- ParentChildForm
- eslint@^8.42.0
- source-map-support@^0.5.21
- ts-jest@29.4.15
- @types/express@5.0.6
- @types/jest@29.5.14
- @typescript-eslint/parser@8.74.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 62 edges
2. `react` - 39 edges
3. `Person` - 38 edges
4. `@nestjs/common` - 36 edges
5. `Roles()` - 35 edges
6. `formatDateDdMmYyyy()` - 29 edges
7. `SpouseWithDetails` - 26 edges
8. `GalleryManagement()` - 26 edges
9. `useAuth()` - 25 edges
10. `@nestjs/mongoose` - 25 edges

## Surprising Connections (you probably didn't know these)
- `PersonListViewProps` --references--> `Person`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/services/personService.ts
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `ParentChildFormProps` --references--> `ParentChildWithDetails`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/services/parentChildService.ts
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  frontend/src/components/ui/sidebar.tsx → frontend/src/components/ui/input.tsx
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts

## Import Cycles
- None detected.

## Communities (91 total, 38 thin omitted)

### Community 0 - "nodeRenderer.ts"
Cohesion: 0.16
Nodes (19): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+11 more)

### Community 2 - "EventsView.tsx"
Cohesion: 0.10
Nodes (26): EventsPage(), useEvents(), CreateEventInput, EventCalendar, eventService, EventSourceType, EventTrigger, FamilyEvent (+18 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.12
Nodes (17): Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarProvider(), SidebarRail() (+9 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.12
Nodes (21): GalleryPage(), Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+13 more)

### Community 7 - "@nestjs/common"
Cohesion: 0.26
Nodes (11): Roles(), ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER (+3 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.10
Nodes (16): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryService, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset (+8 more)

### Community 10 - "ParentChildService"
Cohesion: 0.14
Nodes (7): CreateParentChildDto, UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema, mongoose

### Community 11 - "app.module.ts"
Cohesion: 0.24
Nodes (6): EventModule, Gallery, GallerySchema, Person, PersonSchema, @nestjs/mongoose

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.13
Nodes (9): AuthModule, LoginDto, JwtStrategy, GuestCode, GuestCodeDocument, GuestCodeSchema, UserModule, @nestjs/config (+1 more)

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "person.service.ts"
Cohesion: 0.11
Nodes (9): class-transformer@^0.5.1, class-validator@^0.14.1, Gender, FEMALE, MALE, CreatePersonDto, UpdatePersonDto, class-transformer (+1 more)

### Community 16 - "personService.ts"
Cohesion: 0.18
Nodes (11): ParentChildFormProps, api, LoginResponse, baseUrl, FamilyEdge, ParentChild, parentChildService, PersonWithGenerations (+3 more)

### Community 17 - "backend/package.json"
Cohesion: 0.11
Nodes (17): author, description, @nestjs/schematics@12.0.17, ts-loader@9.6.2, ts-node@^10.9.1, @types/passport-jwt@4.0.2, engines, node (+9 more)

### Community 19 - "app.module.ts"
Cohesion: 0.13
Nodes (7): AppModule, GalleryModule, ParentChildModule, PersonModule, SpouseModule, @nestjs/core, @nestjs/platform-express

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "spouse.service.ts"
Cohesion: 0.13
Nodes (5): UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService

### Community 24 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, bcrypt@^6.0.0, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1 (+21 more)

### Community 26 - "error.ts"
Cohesion: 0.22
Nodes (4): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized

### Community 27 - "Root.tsx"
Cohesion: 0.18
Nodes (13): Home(), AddPersonButton(), AddPersonButtonProps, useWorkspaceHeaderSlots(), useFamilyData(), RootModals(), TopBar(), TopBarProps (+5 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.16
Nodes (20): nextConfig, PersonsPage(), AddPersonModal(), handleClose(), resetForm(), PersonList(), PersonListProps, Toolbar() (+12 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.17
Nodes (11): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, UpdateEventDto (+3 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.12
Nodes (19): PersonNodeRenderer(), PersonNode, PersonNodeProps, TPersionNode, RelationshipNodeProps, TRelationshipNode, Gender, FEMALE (+11 more)

### Community 34 - "Button"
Cohesion: 0.17
Nodes (13): GuestLoginPage(), LoginPage(), ConfirmDialog(), ConfirmDialogProps, Button(), buttonVariants, UserMenuProps, AuthContext (+5 more)

### Community 36 - "GuestCodeModal.tsx"
Cohesion: 0.17
Nodes (15): GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent(), DialogDescription() (+7 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/node@26.6.11, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 41 - "user.service.ts"
Cohesion: 0.06
Nodes (12): AccountType, GITHUB, GOOGLE, NORMAL, CreateUserDto, UpdateUserDto, User, UserDocument (+4 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 45 - "Button"
Cohesion: 0.17
Nodes (20): AddChildModalProps, AddPersonModalProps, DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, Modal() (+12 more)

### Community 46 - "genderUtils.ts"
Cohesion: 0.14
Nodes (11): LoadingOverlay(), LoadingOverlayProps, SearchBar(), SearchBarProps, SpouseForm(), GenderValue, getGenderText(), isFemale() (+3 more)

### Community 47 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 50 - "lucide-react"
Cohesion: 0.24
Nodes (7): AdminGalleryAsset, cloudinaryImageUrl(), ThumbnailSize, formatBytes(), GalleryImageCard(), Props, lucide-react

### Community 51 - "positionCalculator.ts"
Cohesion: 0.22
Nodes (15): FamilyTreeFlow(), HORIZONTAL_GAP, buildChildrenByParentMap(), buildGenerations(), buildGen(), calculateNodePositions(), applyLayout(), calculateLayout() (+7 more)

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): shadcn@^4.23.1, tailwindcss@^4.3.5, @types/react@19.3.3, engines, node, name, private, version (+3 more)

### Community 54 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, eslint-config-prettier@9.1.2, eslint-plugin-prettier@5.5.7, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, supertest@7.3.2, tsconfig-paths@^4.2.0 (+16 more)

### Community 57 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 62 - "WorkspaceShell.tsx"
Cohesion: 0.17
Nodes (18): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+10 more)

### Community 63 - "Person"
Cohesion: 0.26
Nodes (12): AddSpouseModalProps, FamilyTreeFlowProps, PersonDetailModalProps, PersonFormProps, RelationshipDetailModalProps, SpouseFormProps, FamilyNode, ParentChildWithDetails (+4 more)

### Community 71 - "PersonListView.tsx"
Cohesion: 0.24
Nodes (8): PAGE_SIZE_OPTIONS, PageSize, PersonListView(), getBirthDate(), PersonListViewProps, Avatar_Female, Avatar_Male, LOGO_APP

### Community 72 - "galleryService.ts"
Cohesion: 0.33
Nodes (8): GalleryImage, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary, GalleryMutationResult, OptimizeGalleryImageOptions

### Community 73 - "ReturnStatusCode"
Cohesion: 0.25
Nodes (8): ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST, NOT_ACTIVATE_ACCOUNT, NOT_FOUND, SUCCESS, UNAUTHORIZED

### Community 74 - "FamilyTreeFlow.tsx"
Cohesion: 0.29
Nodes (7): @xyflow/react@12.4.3, NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), RelationshipNode, @xyflow/react

### Community 77 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 82 - "GioBellIcon.tsx"
Cohesion: 0.43
Nodes (5): DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), EventNotification

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `LUNAR`, `SOLAR`, `BIRTH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 476 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `gallery.service.ts`, `ParentChildService`, `app.module.ts`, `user.service.ts`, `auth.module.ts`, `person.service.ts`, `backend/package.json`, `app.module.ts`, `spouse.service.ts`, `AppService`, `dependencies`, `error.ts`, `event.service.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `LUNAR` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `AuthService` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `app.module.ts` to `gallery.service.ts`, `ParentChildService`, `user.service.ts`, `auth.module.ts`, `person.service.ts`, `backend/package.json`, `app.module.ts`, `spouse.service.ts`, `dependencies`, `event.service.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/common` to `AuthService`, `person.controller.ts`, `SpouseController`, `ParentChildService`, `user.service.ts`, `ParentChildService`, `EventController`, `Roles`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11822660098522167 - nodes in this community are weakly interconnected._