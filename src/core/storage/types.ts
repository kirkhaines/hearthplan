import type { CalendarEvent, Task } from '../models'

export interface TaskRepo {
  list: () => Promise<Task[]>
  get: (id: string) => Promise<Task | undefined>
  upsert: (task: Task) => Promise<void>
  remove: (id: string) => Promise<void>
}

export interface CalendarEventRepo {
  list: () => Promise<CalendarEvent[]>
  listForTask: (taskId: string) => Promise<CalendarEvent[]>
  get: (id: string) => Promise<CalendarEvent | undefined>
  upsert: (event: CalendarEvent) => Promise<void>
  remove: (id: string) => Promise<void>
}

export interface StorageClient {
  taskRepo: TaskRepo
  calendarEventRepo: CalendarEventRepo
  clearAll: () => Promise<void>
}
