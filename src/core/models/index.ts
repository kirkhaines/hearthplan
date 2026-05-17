export type TaskStatus = 'todo' | 'in_progress' | 'done'

export interface Task {
  id: string
  title: string
  notes?: string
  status: TaskStatus
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export interface CalendarEvent {
  id: string
  title: string
  notes?: string
  taskId?: string
  startAt: string
  endAt?: string
  createdAt: string
  updatedAt: string
}
