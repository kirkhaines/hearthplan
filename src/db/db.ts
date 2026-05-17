import Dexie, { type Table } from 'dexie'
import type { CalendarEvent, Task } from '../core/models'

class HearthplanDb extends Dexie {
  tasks!: Table<Task, string>
  calendarEvents!: Table<CalendarEvent, string>

  constructor() {
    super('hearthplan')
    this.version(1).stores({
      tasks: 'id, status, dueDate, updatedAt',
      calendarEvents: 'id, taskId, startAt, updatedAt',
    })
  }
}

export const db = new HearthplanDb()
