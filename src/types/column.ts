import type { Task } from "./task";

export interface Column {
    id: string;
    title: string;
    type: string;
    tasks: Task[];
}