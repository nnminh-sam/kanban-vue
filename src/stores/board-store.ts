import { defineStore } from "pinia";
import { ref } from "vue";
import type { Column, Task } from "../types";

export const useBoardStore = defineStore('board', () => {
    const columns = ref<Column[]>([
        {
            id: 'col-1', title: 'To do', type: 'todo', tasks: [
                {
                    id: 'task-1', title: 'Task 1', description: 'Description 1',
                },
                {
                    id: 'task-2', title: 'Task 2', description: 'Description 2',
                },
            ],
        },
        {
            id: 'col-2', title: 'In Progress', type: 'in-progress', tasks: [
                {
                    id: 'task-3', title: 'Task 3', description: 'Description 3',
                },
            ],
        },
        {
            id: 'col-3', title: 'Done', type: 'done', tasks: [
                {
                    id: 'task-4', title: 'Task 4', description: 'Description 4',
                },
            ],
        },
    ]);

    const tasks = ref<Task[]>([
    {
      id: 'task-1',
      title: 'Setup Vite and Vue 3',
      description: 'Initialize the project repository and install dependencies.',
    },
    {
      id: 'task-2',
      title: 'Configure Tailwind CSS',
      description: 'Set up v4 design tokens and test utility classes.',
    },
    {
      id: 'task-3',
      title: 'Define Pinia State',
      description: 'Create the boardStore with normalized columns and tasks arrays.',
    }
  ])

  const addTask = (task: Task) => {
    tasks.value.push(task);
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    const task = tasks.value.find(t => t.id ===id);
    if (task) {
        Object.assign(task, updates);
    }
  }

  const deleteTask = (id: string) => {
    tasks.value = tasks.value.filter(t => t.id !== id);
  }

  const moveTask = (taskId: string, targetColumnId: string, newIndex: number) => {
    const taskIndex = tasks.value.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const [task] = tasks.value.splice(taskIndex, 1);
    if (!task) return;

    const targetColumn = columns.value.find(c => c.id === targetColumnId);
    if (!targetColumn) return;

    const buffer = targetColumn.tasks.filter((_, index) => index > newIndex);
    targetColumn.tasks = [...targetColumn.tasks.slice(0, newIndex), task, ...buffer];
  }

  return {
    columns,
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask
  }
}, {
  persist: true
})