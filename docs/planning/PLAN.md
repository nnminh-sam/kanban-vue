# Product Requirements Document (PRD): Vue 3 Kanban Board

## 1. Product Overview
The goal is to build a highly interactive, single-page application (SPA) Kanban board. This project serves as a practical evaluation of Vue 3's Composition API, Single File Components (SFCs), and Pinia state management. 

## 2. Target Users
* **Primary:** Individual professionals needing a clean, visual task management tool.
* **Secondary:** Developers evaluating architectural patterns, specifically looking at how cleanly UI logic separates from state management compared to backend architectures or other frontend frameworks.

## 3. Core Features (MVP)
* **Board Visualization:** A main dashboard displaying distinct columns (e.g., To Do, In Progress, Done).
* **Task Management:** Users can create new task cards, edit existing card details (title, description), and delete cards.
* **Drag-and-Drop (D&D):** Smooth, interactive dragging of cards between columns to update their status.
* **Global State Management:** Centralized state using Pinia to ensure data consistency across components without excessive prop-drilling.
* **Data Persistence:** LocalStorage integration to save the board state between browser reloads (a perfect stepping stone before wiring it up to a Node.js/Express backend later).

---

# 1-Week Implementation Plan

## Milestone 1: Foundation & Architecture (Day 1)
**Goal:** Scaffold the application, set up the tooling, and define the core data structures.

* [X] Initialize a new Vue 3 project using Vite (`npm create vite@latest my-kanban -- --template vue-ts`).
* [X] Clean up boilerplate code and set up the directory structure (`/components`, `/stores`, `/types`, `/assets`).
* [X] Install and configure Tailwind CSS for rapid, utility-first styling within your `.vue` files.
* [X] Install Pinia (`npm install pinia`) and register it in `main.ts`.
* [X] Create a `types/index.ts` file to define the TypeScript interfaces for `Task` (id, title, description, columnId) and `Column` (id, title).

## Milestone 2: State Management Engine (Day 2)
**Goal:** Build the Pinia store to handle all business logic and state mutations.

* [X] Create `stores/boardStore.ts`.
* [X] Define the reactive state: an array of columns and an array of tasks.
* [X] Implement actions (the "backend" of your frontend):
    * `addTask(task: Task)`
    * `updateTask(id: string, updates: Partial<Task>)`
    * `deleteTask(id: string)`
    * `moveTask(taskId: string, targetColumnId: string, newIndex: number)`
* [X] Implement a Vue `watch` inside the store to automatically serialize and save the state to `localStorage` whenever it changes.

## Milestone 3: Core UI Components (Days 3-4)
**Goal:** Build the visual layout using Vue Single File Components, utilizing Tailwind for styling.

* [ ] **App Layout:** Create the main application wrapper with a top navigation bar and a horizontal scrolling container for the board.
* [ ] **Column Component (`Column.vue`):** * Accept a `column` prop.
    * Render the column header.
    * Create a computed property to filter the store's tasks and return only those belonging to this column.
* [ ] **Card Component (`Card.vue`):**
    * Accept a `task` prop.
    * Style the card to look like a clean, clickable ticket.
* [ ] **Add Task UI:** Implement a simple inline form or button at the bottom of each column to quickly dispatch the `addTask` action to Pinia.

## Milestone 4: Drag and Drop Integration (Day 5)
**Goal:** Implement the "Strength Test" feature—fluid drag and drop that triggers reactivity without performance bottlenecks.

* [ ] Research and install a Vue 3 compatible D&D library (e.g., `vuedraggable` which wraps Sortable.js, or implement HTML5 native Drag and Drop API if you prefer zero dependencies).
* [ ] Wrap the task lists inside `Column.vue` with the draggable component.
* [ ] Map the D&D `@change` or `@end` events to trigger your `moveTask` Pinia action.
* [ ] Test extensively: Ensure that moving a card updates the Pinia store, which in turn seamlessly updates the DOM via Vue's Proxies without re-rendering the entire board.

## Milestone 5: Modals & Polish (Days 6-7)
**Goal:** Add detailed interactions, refine the UX, and perform a code review.

* [ ] **Task Modal (`TaskModal.vue`):**
    * Create a modal component that opens when a card is clicked.
    * Bind inputs (using `v-model`) to edit the task's title and description.
    * Dispatch the `updateTask` action on save.
* [ ] **UX Polish:** Add subtle Tailwind transitions (e.g., hover effects on cards, smooth modal fade-ins).
* [ ] **Refactor:** Review your SFCs. Ensure the script setup is clean, logic is properly delegated to Pinia, and templates are purely presentational.
* [ ] **Evaluation:** Take notes on the developer experience. How did managing reactivity with `ref` and `reactive` feel compared to compiler-based approaches?