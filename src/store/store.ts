import { configureStore } from '@reduxjs/toolkit'
import aiGenerationReducer from './slices/aiGenerationSlice'
import canvasReducer from './slices/canvasSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    aiGeneration: aiGenerationReducer,
    canvas: canvasReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['canvas/updateCanvas'],
        ignoredPaths: ['canvas.fabricInstance'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
