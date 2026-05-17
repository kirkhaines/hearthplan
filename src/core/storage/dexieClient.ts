import { db } from '../../db/db'
import type { CalendarEvent, Task } from '../models'
import type { CalendarEventRepo, StorageClient, TaskRepo } from './types'

class DexieTaskRepo implements TaskRepo {
  async list() {
    return db.tasks.orderBy('updatedAt').reverse().toArray()
  }

  async get(id: string) {
    return db.tasks.get(id)
  }

  async upsert(task: Task) {
    await db.tasks.put(task)
  }

  async remove(id: string) {
    await db.tasks.delete(id)
  }
}

class DexieCalendarEventRepo implements CalendarEventRepo {
  async list() {
    return db.calendarEvents.orderBy('startAt').toArray()
  }

  async listForTask(taskId: string) {
    return db.calendarEvents.where('taskId').equals(taskId).sortBy('startAt')
  }

  async get(id: string) {
    return db.calendarEvents.get(id)
  }

  async upsert(event: CalendarEvent) {
    await db.calendarEvents.put(event)
  }

  async remove(id: string) {
    await db.calendarEvents.delete(id)
  }
}

export const createDexieStorageClient = (): StorageClient => ({
  taskRepo: new DexieTaskRepo(),
  calendarEventRepo: new DexieCalendarEventRepo(),
  clearAll: async () => {
    await db.transaction('rw', db.tasks, db.calendarEvents, async () => {
      await Promise.all([db.tasks.clear(), db.calendarEvents.clear()])
    })
  },
})
