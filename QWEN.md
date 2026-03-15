# Vue Kanban - Project Context

## Project Overview

A **Kanban board application** built with **Vue 3**, **TypeScript**, **Vite**, and **Pinia** for state management. The application features a drag-and-drop style task management interface with columns representing different workflow states (To Do, In Progress, Done). Tasks are persisted to localStorage for data persistence across sessions.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Vue 3 (Composition API with `<script setup>`) |
| Language | TypeScript |
| Build Tool | Vite |
| State Management | Pinia |
| Styling | Tailwind CSS v4 |
| Icons | SVG (custom icons in `/public/icons.svg`) |

## Project Structure

```
vue-kanban/
├── src/
│   ├── assets/          # Static assets (images, SVGs)
│   ├── components/      # Vue components
│   ├── stores/          # Pinia stores (board-store.ts)
│   ├── types/           # TypeScript type definitions
│   │   ├── task.ts      # Task interface
│   │   ├── column.ts    # Column interface
│   │   └── index.ts     # Type exports
│   ├── App.vue          # Root component
│   ├── main.ts          # Application entry point
│   └── style.css        # Global styles with Tailwind
├── public/              # Static public assets
├── docs/planning/       # Documentation and planning
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── index.html           # HTML entry point
```

## Building and Running

### Prerequisites
- Node.js (version compatible with the project dependencies)
- npm

### Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Type Checking

The project uses strict TypeScript configuration with the following linting rules enabled:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`
- `noUncheckedSideEffectImports: true`

Run type checking as part of the build:
```bash
npm run build  # Runs vue-tsc -b && vite build
```

## Core Architecture

### State Management (Pinia)

The `board-store.ts` manages the entire application state:

- **Columns**: Array of column objects (To Do, In Progress, Done)
- **Tasks**: Array of task objects
- **Persistence**: Automatic localStorage sync via watchers
- **Actions**:
  - `addTask(task)` - Add a new task
  - `updateTask(id, updates)` - Update an existing task
  - `deleteTask(id)` - Remove a task
  - `moveTask(taskId, targetColumnId, newIndex)` - Move task between columns

### Type Definitions

```typescript
interface Task {
    id: string;
    title: string;
    description: string;
}

interface Column {
    id: string;
    title: string;
    type: string;
    tasks: Task[];
}
```

### Styling

Tailwind CSS v4 is configured with custom theme tokens in `src/style.css`:

- `--color-brand-primary`: Primary brand color (#3b82f6)
- `--color-brand-hover`: Hover state color (#2563eb)
- `--color-board-bg`: Board background (#f3f4f6)
- `--color-column-bg`: Column background (#e5e7eb)
- `--color-card-bg`: Card background (#ffffff)

## Development Conventions

### Code Style
- Use **Composition API** with `<script setup>` syntax
- Keep components small and focused (under 100 lines if possible)
- Use **TypeScript** types and interfaces consistently
- Follow the [Vue Style Guide](https://vuejs.org/style-guide/)

### State Management
- Use Pinia stores for shared state
- Leverage `defineStore` for creating stores
- Use reactive refs and computed properties
- Implement watchers for side effects (e.g., localStorage persistence)

### File Organization
- Components in `src/components/`
- Stores in `src/stores/`
- Type definitions in `src/types/`
- Assets in `src/assets/`

## Key Files

| File | Purpose |
|------|---------|
| `src/main.ts` | App initialization, Pinia setup |
| `src/App.vue` | Root component |
| `src/stores/board-store.ts` | Central state management |
| `src/types/` | TypeScript interfaces |
| `src/style.css` | Tailwind configuration and global styles |
| `vite.config.ts` | Vite build configuration |
| `tsconfig.app.json` | TypeScript compiler options |

## Testing

> **Note**: No test framework is currently configured in the project. The `AGENT.md` mentions `npm test` but no test scripts exist in `package.json`.

To add testing, consider:
- **Vitest** for unit testing (Vite-native)
- **Vue Test Utils** for component testing
- **Playwright** or **Cypress** for E2E testing

## Known Considerations

1. The project is in early development (version 0.0.0)
2. The main `App.vue` currently renders a placeholder `HelloWorld` component
3. The board store is fully implemented but not yet connected to UI components
4. No drag-and-drop library is installed yet (will be needed for task movement)
5. No routing is configured (single-page application)
