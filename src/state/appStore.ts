import { create } from 'zustand'
import { createDexieStorageClient } from '../core/storage/dexieClient'
import type { StorageClient } from '../core/storage/types'

type AppState = {
  storage: StorageClient
}

const storage = createDexieStorageClient()

export const useAppStore = create<AppState>(() => ({
  storage,
}))
