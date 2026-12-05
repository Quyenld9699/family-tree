# Graph Report - frontend  (2026-12-05)

## Corpus Check
- 113 files · ~40,642 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .ico 1)

## Summary
- 723 nodes · 2016 edges · 32 communities (25 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01c0a0d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PersonDetailModal.tsx
- Button
- GalleryManagement.tsx
- PersonsView.tsx
- PersonNode.tsx
- personService.ts
- EventsView.tsx
- Person
- layout.tsx
- components.json
- positionCalculator.ts
- compilerOptions
- dependencies
- LunarInstance
- nodeRenderer.ts
- devDependencies
- Family Tree Visualization Module Structure
- FamilyTreeFlow.tsx
- AuthService
- package.json
- [...path]/route.ts
- [action]/route.ts
- eslint.config.mjs
- scripts
- Persons/utils.ts
- README.md
- postcss.config.mjs
- AGENTS.md
- axios
- @types/node@26.6.11
- Lunar
- Solar

## God Nodes (most connected - your core abstractions)
1. `Button()` - 66 edges
2. `react` - 42 edges
3. `Input()` - 39 edges
4. `Person` - 38 edges
5. `lucide-react` - 32 edges
6. `GalleryManagement()` - 31 edges
7. `SelectContent()` - 29 edges
8. `formatDateDdMmYyyy()` - 29 edges
9. `PersonDetailModal()` - 28 edges
10. `Select()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `SidebarInput()` --calls--> `Input()`  [EXTRACTED]
  src/components/ui/sidebar.tsx → src/components/ui/input.tsx
- `EventsPage()` --calls--> `EventsView()`  [EXTRACTED]
  src/app/events/page.tsx → src/views/Events/EventsView.tsx
- `GalleryPage()` --calls--> `GalleryManagement()`  [EXTRACTED]
  src/app/gallery/page.tsx → src/views/GalleryManagement/GalleryManagement.tsx
- `GuestLoginPage()` --calls--> `Button()`  [EXTRACTED]
  src/app/guest-login/page.tsx → src/components/ui/button.tsx
- `GuestLoginPage()` --calls--> `Input()`  [EXTRACTED]
  src/app/guest-login/page.tsx → src/components/ui/input.tsx

## Import Cycles
- None detected.

## Communities (32 total, 7 thin omitted)

### Community 0 - "PersonDetailModal.tsx"
Cohesion: 0.07
Nodes (55): react, react-toastify, @tanstack/react-query, AddChildModal(), AddChildModalProps, AddPersonModal(), handleClose(), resetForm() (+47 more)

### Community 1 - "Button"
Cohesion: 0.06
Nodes (60): class-variance-authority@^0.7.1, cn@^0.5.2, @base-ui/react, class-variance-authority, cn, lucide-react, AddPersonButton(), AddPersonButtonProps (+52 more)

### Community 2 - "GalleryManagement.tsx"
Cohesion: 0.06
Nodes (50): GalleryPage(), GuestCode, GuestCodeModal(), formatDate(), GuestCodeModalProps, isExpired(), Dialog(), DialogContent() (+42 more)

### Community 3 - "PersonsView.tsx"
Cohesion: 0.07
Nodes (32): nextConfig, next, GuestLoginPage(), LoginPage(), PersonsPage(), LoadingOverlay(), LoadingOverlayProps, UserMenuProps (+24 more)

### Community 4 - "PersonNode.tsx"
Cohesion: 0.08
Nodes (31): @xyflow/react, DeceasedHalo(), DeceasedHaloProps, PersonNodeRenderer(), handleExport(), PersonNode, PersonNodeProps, TPersionNode (+23 more)

### Community 5 - "personService.ts"
Cohesion: 0.13
Nodes (15): api, AuthSessionExpiredError, refreshAccessToken(), RetriableRequestConfig, SessionRefreshPayload, SessionUser, AuthActionResponse, authService (+7 more)

### Community 6 - "EventsView.tsx"
Cohesion: 0.11
Nodes (25): EventsPage(), useEvents(), CreateEventInput, EventCalendar, eventService, EventSourceType, EventTrigger, FamilyEvent (+17 more)

### Community 7 - "Person"
Cohesion: 0.13
Nodes (25): Home(), AddSpouseModalProps, FamilyTreeFlowProps, PersonDetailModalProps, PersonFormProps, PersonListViewProps, RelationshipDetailModalProps, SpouseFormProps (+17 more)

### Community 8 - "layout.tsx"
Cohesion: 0.13
Nodes (14): next-themes@^0.4.6, next-themes, metadata, RootLayout(), viewport, Providers(), ThemeAwareToastContainer(), ThemeProvider() (+6 more)

### Community 9 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 10 - "positionCalculator.ts"
Cohesion: 0.19
Nodes (17): ParentChildFormProps, ParentChildWithDetails, buildGenerations(), buildGen(), renderPerson(), renderSpouseRelationship(), calculateNodePositions(), applyLayout() (+9 more)

### Community 11 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 12 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, @base-ui/react@^1.9.0, clsx@^2.1.1, html-to-image@1.11.13, jwt-decode@4.0.0, lucide-react@^1.86.0, next@16.4.6, react@19.3.1 (+12 more)

### Community 13 - "LunarInstance"
Cohesion: 0.10
Nodes (5): lunar-javascript, LunarInstance, LunarStatic, SolarInstance, SolarStatic

### Community 14 - "nodeRenderer.ts"
Cohesion: 0.18
Nodes (16): DEFAULT_EDGE_STYLE, EDGE_STYLE, GEN_GAP, GEN_VERTICAL_SPACE, GENERATION_BOX_STYLE, GROUP_PADDING, HORIZONTAL_GAP, OFFSET_PERSON (+8 more)

### Community 15 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, postcss@8.5.34, tailwindcss@^4.3.5, tw-animate-css@^1.4.0, @types/js-cookie@^3.0.6, @types/jwt-decode@^2.2.1, @types/react@19.3.3, @types/react-dom@19.3.0 (+9 more)

### Community 16 - "Family Tree Visualization Module Structure"
Cohesion: 0.12
Nodes (16): Benefits of New Structure, Constants (`constants/`), Family Tree Visualization Module Structure, Future Improvements, `generationBuilder.ts`, `layoutConstants.ts`, Main Component, Module Structure (+8 more)

### Community 17 - "FamilyTreeFlow.tsx"
Cohesion: 0.20
Nodes (13): FamilyTreeFlow(), getIsDesktopViewport(), NodeClickContext, NodeClickHandlers, nodeTypes, RelationshipNodeRenderer(), subscribeToDesktopViewport(), TreeElementMap (+5 more)

### Community 19 - "package.json"
Cohesion: 0.17
Nodes (11): js-cookie@3.0.8, lunar-javascript@1.7.8, @tailwindcss/postcss@^4.3.5, engines, node, name, private, version (+3 more)

### Community 20 - "[...path]/route.ts"
Cohesion: 0.20
Nodes (8): backendBaseUrl, bodylessMethods, DELETE, GET, HEAD, PATCH, POST, PUT

### Community 21 - "[action]/route.ts"
Cohesion: 0.42
Nodes (8): accessLifetime(), BackendAuthPayload, backendBaseUrl, clearAuthCookies(), cookieOptions(), POST(), readAccessClaims(), safeUser()

### Community 22 - "eslint.config.mjs"
Cohesion: 0.25
Nodes (7): eslintConfig, eslint@^10.16.0, eslint-config-next@16.4.6, eslint-config-prettier@^10.1.9, eslint, eslint-config-next, eslint-config-prettier

### Community 23 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 24 - "Persons/utils.ts"
Cohesion: 0.50
Nodes (3): extractId(), PAGE_SIZE_OPTIONS, PersonListState

### Community 25 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **4 isolated node(s):** `MALE`, `FEMALE`, `Solar`, `Lunar`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 253 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `PersonDetailModal.tsx` to `Button`, `GalleryManagement.tsx`, `PersonsView.tsx`, `PersonNode.tsx`, `EventsView.tsx`, `Person`, `layout.tsx`, `dependencies`, `FamilyTreeFlow.tsx`, `package.json`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `MALE`, `FEMALE`, `Solar` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PersonDetailModal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06837194337194337 - nodes in this community are weakly interconnected._
- **Why does `next` connect `PersonsView.tsx` to `PersonDetailModal.tsx`, `Button`, `GalleryManagement.tsx`, `PersonNode.tsx`, `Person`, `layout.tsx`, `dependencies`, `package.json`, `[...path]/route.ts`, `[action]/route.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05956112852664577 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `PersonDetailModal.tsx`, `GalleryManagement.tsx`, `PersonsView.tsx`, `EventsView.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `GalleryManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05593561368209256 - nodes in this community are weakly interconnected._