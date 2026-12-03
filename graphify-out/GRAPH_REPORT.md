# Graph Report - family-tree  (2026-12-03)

## Corpus Check
- 179 files · ~83,190 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 9, .example 1, .ico 1)

## Summary
- 1347 nodes · 3103 edges · 91 communities (56 shown, 35 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d47fd36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FamilyTreeFlow.tsx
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
- CloudinaryService
- components.json
- auth.module.ts
- compilerOptions
- person.controller.ts
- Person
- backend/package.json
- Roles
- user.service.ts
- Roles
- compilerOptions
- LunarInstance
- eventOccurrence.ts
- layout.tsx
- dependencies
- error.ts
- Person
- PersonsView.tsx
- FamilyTreeFlow.tsx
- scripts
- event.service.ts
- Solar
- PersonNode.tsx
- SpouseForm.tsx
- OptimizeGalleryImageDto
- GuestCodeModal.tsx
- WorkspaceShell.tsx
- AuthService
- devDependencies
- jest
- CreateUserDto
- dependencies
- mongodb
- export-data.js
- PersonDetailModal
- Button
- formatDateDdMmYyyy
- nest-cli.json
- eslint.config.mjs
- UserController
- user.module.ts
- scripts
- frontend/package.json
- devDependencies
- GalleryService
- AppService
- @nestjs/mongoose
- @types/supertest@7.2.1
- vercel.json
- SidebarContextProps
- postcss.config.mjs
- spouse.controller.ts
- AddChildModal
- PersonList.tsx
- SearchBar
- Lunar
- Solar
- Root.tsx
- CreateEventDto
- galleryService.ts
- positionCalculator.ts
- EventService
- EventTrigger
- AddSpouseModal
- GioBellIcon.tsx
- ParentChildForm
- class-validator
- lunarParts.ts
- eslint-plugin-prettier@5.5.7
- supertest
- ts-jest@29.4.15
- axios
- tailwind-merge@^3.7.3
- eslint-config-prettier@^10.1.9
- tw-animate-css@^1.4.0
- tsconfig-paths@^4.2.0
- @typescript-eslint/parser@8.74.0

## God Nodes (most connected - your core abstractions)
1. `Button()` - 62 edges
2. `react` - 39 edges
3. `Person` - 38 edges
4. `@nestjs/common` - 36 edges
5. `Roles()` - 35 edges
6. `formatDateDdMmYyyy()` - 29 edges
7. `lucide-react` - 28 edges
8. `SpouseWithDetails` - 26 edges
9. `GalleryManagement()` - 26 edges
10. `useAuth()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `getBirthDate()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/PersonListView/PersonListView.tsx → frontend/src/utils/dateUtils.ts
- `LayoutSpouse` --references--> `SpouseWithDetails`  [EXTRACTED]
  frontend/src/views/utils/positionCalculator.ts → frontend/src/services/spouseService.ts
- `PersonNodeRenderer()` --calls--> `PersonNode`  [EXTRACTED]
  frontend/src/components/FamilyTree/FamilyTreeFlow.tsx → frontend/src/components/PersonNode/PersonNode.tsx
- `getSpouseLabel()` --calls--> `formatDateDdMmYyyy()`  [EXTRACTED]
  frontend/src/components/ParentChildForm/ParentChildForm.tsx → frontend/src/utils/dateUtils.ts
- `GuestLoginPage()` --calls--> `useAuth()`  [EXTRACTED]
  frontend/src/app/guest-login/page.tsx → frontend/src/context/AuthContext.tsx

## Import Cycles
- None detected.

## Communities (91 total, 35 thin omitted)

### Community 0 - "FamilyTreeFlow.tsx"
Cohesion: 0.19
Nodes (15): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, OFFSET_PERSON, OFFSET_RELATIONSHIP (+7 more)

### Community 2 - "EventsView.tsx"
Cohesion: 0.10
Nodes (26): EventsPage(), useEvents(), CreateEventInput, EventCalendar, eventService, EventSourceType, EventTrigger, FamilyEvent (+18 more)

### Community 3 - "sidebar.tsx"
Cohesion: 0.12
Nodes (17): Input(), Separator(), SidebarContext, SidebarInput(), SidebarMenuButton(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarRail() (+9 more)

### Community 4 - "GalleryManagement.tsx"
Cohesion: 0.12
Nodes (21): GalleryPage(), Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+13 more)

### Community 7 - "@nestjs/common"
Cohesion: 0.25
Nodes (10): ROLES_KEY, RolesGuard, UserRoles, ADMIN, EDITOR, GUEST, USER, @nestjs/common (+2 more)

### Community 9 - "gallery.service.ts"
Cohesion: 0.11
Nodes (15): CloudinaryModule, CloudinaryProvider, CloudinaryResource, CloudinaryUsage, OptimizeImageOptions, escapeRegex(), GalleryAdminAsset, GalleryCursor (+7 more)

### Community 10 - "ParentChildService"
Cohesion: 0.15
Nodes (6): CreateParentChildDto, UpdateParentChildDto, ParentChildService, ParentChild, ParentChildDocument, ParentChildSchema

### Community 12 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "auth.module.ts"
Cohesion: 0.14
Nodes (7): AuthModule, LoginDto, JwtStrategy, GuestCode, bcrypt, @nestjs/config, @nestjs/jwt

### Community 14 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames (+16 more)

### Community 15 - "person.controller.ts"
Cohesion: 0.16
Nodes (5): Gender, FEMALE, MALE, CreatePersonDto, UpdatePersonDto

### Community 16 - "Person"
Cohesion: 0.17
Nodes (11): api, LoginResponse, baseUrl, FamilyEdge, FamilyNode, ParentChild, parentChildService, PersonWithGenerations (+3 more)

### Community 17 - "backend/package.json"
Cohesion: 0.10
Nodes (19): author, description, @nestjs/schematics@12.0.17, source-map-support@^0.5.21, @types/bcrypt@^6.0.0, @types/jest@29.5.14, @typescript-eslint/eslint-plugin@8.74.0, engines (+11 more)

### Community 18 - "Roles"
Cohesion: 0.15
Nodes (3): Roles(), UpdateEventDto, EventController

### Community 19 - "user.service.ts"
Cohesion: 0.19
Nodes (4): GuestCodeDocument, UserDocument, UserService, @nestjs/testing

### Community 21 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 22 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 23 - "eventOccurrence.ts"
Cohesion: 0.29
Nodes (12): addDays(), daysUntil(), getActiveTriggers(), getWeekdayLabel(), mondayOf(), monthsBefore(), nextOccurrence(), occurrenceForCycle() (+4 more)

### Community 24 - "layout.tsx"
Cohesion: 0.17
Nodes (10): metadata, RootLayout(), viewport, Providers(), KEYWORD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL (+2 more)

### Community 25 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, bcrypt@^6.0.0, cloudinary@^2.8.0, express@5.3.0, lunar-javascript@^1.7.7, mongoose@^8.10.0, @nestjs/common@12.6.3, @nestjs/config@12.1.1 (+20 more)

### Community 26 - "error.ts"
Cohesion: 0.12
Nodes (12): ErrorAcountNotActive, ErrorEmailRegisterExist, ErrorExpiredToken, ErrorUnauthorized, ReturnStatusCode, BAD_REQUEST, CREATED, EMAIL_REGISTER_EXIST (+4 more)

### Community 27 - "Person"
Cohesion: 0.16
Nodes (17): AddSpouseModalProps, FamilyTreeFlowProps, ParentChildFormProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps, SpouseFormProps (+9 more)

### Community 28 - "PersonsView.tsx"
Cohesion: 0.16
Nodes (18): PersonsPage(), LoadingOverlay(), LoadingOverlayProps, useFamilyData(), Pagination(), Toolbar(), ToolbarProps, AddChildModal (+10 more)

### Community 29 - "FamilyTreeFlow.tsx"
Cohesion: 0.21
Nodes (12): @xyflow/react@12.4.3, FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, PersonNodeRenderer(), RelationshipNodeRenderer() (+4 more)

### Community 30 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, format, lint, seed, start, start:debug (+7 more)

### Community 31 - "event.service.ts"
Cohesion: 0.13
Nodes (12): EventCalendar, LUNAR, SOLAR, EventSourceType, BIRTH, DEATH, MANUAL, EventModule (+4 more)

### Community 32 - "Solar"
Cohesion: 0.13
Nodes (3): lunar-javascript, Lunar, Solar

### Community 33 - "PersonNode.tsx"
Cohesion: 0.11
Nodes (20): DeceasedHalo(), DeceasedHaloProps, PersonNode, PersonNodeProps, TPersionNode, RelationshipNodeProps, TRelationshipNode, Gender (+12 more)

### Community 34 - "SpouseForm.tsx"
Cohesion: 0.29
Nodes (7): PersonListView(), getBirthDate(), SpouseForm(), GenderValue, getGenderText(), isFemale(), isMale()

### Community 36 - "GuestCodeModal.tsx"
Cohesion: 0.18
Nodes (14): GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent(), DialogDescription() (+6 more)

### Community 37 - "WorkspaceShell.tsx"
Cohesion: 0.15
Nodes (20): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarInset(), SidebarMenu() (+12 more)

### Community 39 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^10.16.0, postcss@8.5.34, @tailwindcss/postcss@^4.3.5, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/node@26.6.11, @types/react-dom@19.3.0 (+9 more)

### Community 40 - "jest"
Cohesion: 0.17
Nodes (12): jest, collectCoverageFrom, coverageDirectory, extensionsToTreatAsEsm, moduleFileExtensions, moduleNameMapper, rootDir, testEnvironment (+4 more)

### Community 42 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1, cn@^0.5.2, js-cookie@3.0.8, jwt-decode@4.0.0, lucide-react@^1.86.0 (+11 more)

### Community 43 - "mongodb"
Cohesion: 0.18
Nodes (10): MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_ROOT_USERNAME, environment, image, ports, volumes, services, mongodb (+2 more)

### Community 46 - "Button"
Cohesion: 0.12
Nodes (22): GuestLoginPage(), LoginPage(), AddChildModalProps, AddPersonButtonProps, AddPersonModal(), handleClose(), resetForm(), AddPersonModalProps (+14 more)

### Community 47 - "formatDateDdMmYyyy"
Cohesion: 0.18
Nodes (17): DateInput(), handleChange(), DateInputProps, Gallery(), GalleryProps, RelationshipDetailModal(), UserMenuProps, AuthContext (+9 more)

### Community 48 - "nest-cli.json"
Cohesion: 0.33
Nodes (5): collection, compilerOptions, deleteOutDir, $schema, sourceRoot

### Community 49 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 51 - "user.module.ts"
Cohesion: 0.21
Nodes (7): AccountType, GITHUB, GOOGLE, NORMAL, User, UserSchema, UserModule

### Community 52 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 53 - "frontend/package.json"
Cohesion: 0.17
Nodes (11): shadcn@^4.23.1, tailwindcss@^4.3.5, @types/react@19.3.3, engines, node, name, private, version (+3 more)

### Community 54 - "devDependencies"
Cohesion: 0.08
Nodes (26): devDependencies, eslint@^8.42.0, eslint-config-prettier@9.1.2, jest@29.7.0, @nestjs/cli@12.0.15, @nestjs/testing@12.6.3, prettier@3.10.1, ts-loader@9.6.2 (+18 more)

### Community 55 - "GalleryService"
Cohesion: 0.13
Nodes (3): AdminGalleryQueryDto, GalleryService, numberOrZero()

### Community 56 - "AppService"
Cohesion: 0.16
Nodes (5): AppController, AppModule, AppService, @nestjs/core, @nestjs/platform-express

### Community 57 - "@nestjs/mongoose"
Cohesion: 0.12
Nodes (10): GuestCodeSchema, GalleryModule, Gallery, GallerySchema, ParentChildModule, PersonModule, Person, PersonSchema (+2 more)

### Community 62 - "spouse.controller.ts"
Cohesion: 0.14
Nodes (7): CreateSpouseDto, UpdateSpouseDto, Spouse, SpouseDocument, SpouseSchema, SpouseService, mongoose

### Community 64 - "PersonList.tsx"
Cohesion: 0.12
Nodes (18): nextConfig, PAGE_SIZE_OPTIONS, PageSize, Avatar_Female, Avatar_Male, LOGO_APP, AdminGalleryAsset, cloudinaryImageUrl() (+10 more)

### Community 65 - "SearchBar"
Cohesion: 0.29
Nodes (3): SearchBar(), FloatingControls(), FloatingControlsProps

### Community 70 - "Root.tsx"
Cohesion: 0.27
Nodes (11): Home(), AddPersonButton(), useWorkspaceHeaderSlots(), AddChildModal, AddPersonModal, AddSpouseModal, PersonDetailModal, RelationshipDetailModal (+3 more)

### Community 72 - "galleryService.ts"
Cohesion: 0.33
Nodes (8): GalleryImage, AdminGalleryAssetsResponse, AdminGalleryLinkedPerson, AdminGalleryQuery, AdminGallerySummary, CloudinaryUsageSummary, GalleryMutationResult, OptimizeGalleryImageOptions

### Community 73 - "positionCalculator.ts"
Cohesion: 0.20
Nodes (17): HORIZONTAL_GAP, buildChildrenByParentMap(), buildGenerations(), buildGen(), renderPerson(), renderSpouseRelationship(), calculateNodePositions(), applyLayout() (+9 more)

### Community 75 - "EventTrigger"
Cohesion: 0.29
Nodes (6): EventTrigger, DAY_OF, ONE_DAY, ONE_MONTH, ONE_WEEK, WEEK_START

### Community 76 - "AddSpouseModal"
Cohesion: 0.33
Nodes (3): AddSpouseModal(), handleSubmit(), validateOrder()

### Community 77 - "GioBellIcon.tsx"
Cohesion: 0.43
Nodes (5): DaysLabel(), GioBellIcon(), GioBellIconProps, typeLabel(), EventNotification

### Community 79 - "class-validator"
Cohesion: 0.40
Nodes (4): class-transformer@^0.5.1, class-validator@^0.14.1, class-transformer, class-validator

## Knowledge Gaps
- **32 isolated node(s):** `FEMALE`, `MALE`, `BAD_REQUEST`, `CREATED`, `EMAIL_REGISTER_EXIST` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 477 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `gallery.service.ts`, `ParentChildService`, `auth.module.ts`, `person.controller.ts`, `backend/package.json`, `user.module.ts`, `user.service.ts`, `AppService`, `dependencies`, `error.ts`, `@nestjs/mongoose`, `spouse.controller.ts`, `event.service.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `FEMALE`, `MALE`, `BAD_REQUEST` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `EventsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `gallery.service.ts`, `ParentChildService`, `auth.module.ts`, `person.controller.ts`, `backend/package.json`, `user.module.ts`, `user.service.ts`, `AppService`, `dependencies`, `spouse.controller.ts`, `event.service.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11954022988505747 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `Roles` to `AuthService`, `person.controller.ts`, `SpouseController`, `@nestjs/common`, `ParentChildService`, `ParentChildService`, `CloudinaryService`, `person.controller.ts`, `UserController`, `Roles`, `GalleryService`, `spouse.controller.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12183908045977011 - nodes in this community are weakly interconnected._