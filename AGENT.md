# AGENTS.md

## Project Overview

This project is a Vue 3 application built with Vite and TypeScript, using the Composition API and Pinia for state management. It follows standard Vue community best practices.

## Tech Stack

- **Framework:** Vue 3 (Composition API with `<script setup>`)
- **Language:** TypeScript
- **Build Tool:** Vite
- **State Management:** [Pinia](https://pinia.vuejs.org)
- **Routing:** [Vue Router](https://router.vuejs.org)
- **Utility Composables:** [VueUse](https://vueuse.org)

## Setup Commands

- Install dependencies: `npm install`
- Run development server: `npm run dev`

## Testing Instructions

- Run all tests: `npm test`
- All code changes must pass existing tests and include relevant new tests before a pull request is merged.

## Code Style Guidelines

- Prioritize the Composition API and `<script setup>` syntax for all new components.
- Keep components small and focused (under 100 lines if possible).
- Use TypeScript types and interfaces consistently throughout the codebase.
- Adhere to the [Vue Style Guide](https://vuejs.org/style-guide/).

## Boundaries

- Do not modify files in the `/public` directory without explicit instructions.
- Avoid using the Options API unless absolutely necessary for compatibility reasons.
