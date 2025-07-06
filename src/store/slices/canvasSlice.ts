import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CanvasLayer {
  id: string
  name: string
  type: 'image' | 'text' | 'shape' | 'effect'
  visible: boolean
  locked: boolean
  opacity: number
  blendMode: string
  data: any
}

export interface CanvasState {
  layers: CanvasLayer[]
  activeLayerId: string | null
  dimensions: { width: number; height: number }
  zoom: number
  panX: number
  panY: number
  fabricInstance: any | null
  history: any[]
  historyIndex: number
  isDrawing: boolean
  selectedTool: 'select' | 'brush' | 'eraser' | 'text' | 'shape'
  brushSettings: {
    size: number
    opacity: number
    color: string
    hardness: number
  }
}

const initialState: CanvasState = {
  layers: [],
  activeLayerId: null,
  dimensions: { width: 1024, height: 1024 },
  zoom: 1,
  panX: 0,
  panY: 0,
  fabricInstance: null,
  history: [],
  historyIndex: -1,
  isDrawing: false,
  selectedTool: 'select',
  brushSettings: {
    size: 20,
    opacity: 100,
    color: '#000000',
    hardness: 100,
  },
}

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    addLayer: (state, action: PayloadAction<CanvasLayer>) => {
      state.layers.push(action.payload)
      state.activeLayerId = action.payload.id
    },
    removeLayer: (state, action: PayloadAction<string>) => {
      state.layers = state.layers.filter(layer => layer.id !== action.payload)
      if (state.activeLayerId === action.payload) {
        state.activeLayerId = state.layers[0]?.id || null
      }
    },
    updateLayer: (state, action: PayloadAction<{ id: string; updates: Partial<CanvasLayer> }>) => {
      const layer = state.layers.find(l => l.id === action.payload.id)
      if (layer) {
        Object.assign(layer, action.payload.updates)
      }
    },
    setActiveLayer: (state, action: PayloadAction<string>) => {
      state.activeLayerId = action.payload
    },
    reorderLayers: (state, action: PayloadAction<string[]>) => {
      const reorderedLayers = action.payload.map(id => 
        state.layers.find(layer => layer.id === id)!
      ).filter(Boolean)
      state.layers = reorderedLayers
    },
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.1, Math.min(5, action.payload))
    },
    setPan: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.panX = action.payload.x
      state.panY = action.payload.y
    },
    setCanvasDimensions: (state, action: PayloadAction<{ width: number; height: number }>) => {
      state.dimensions = action.payload
    },
    setFabricInstance: (state, action: PayloadAction<any>) => {
      state.fabricInstance = action.payload
    },
    setSelectedTool: (state, action: PayloadAction<CanvasState['selectedTool']>) => {
      state.selectedTool = action.payload
    },
    updateBrushSettings: (state, action: PayloadAction<Partial<CanvasState['brushSettings']>>) => {
      state.brushSettings = { ...state.brushSettings, ...action.payload }
    },
    setIsDrawing: (state, action: PayloadAction<boolean>) => {
      state.isDrawing = action.payload
    },
    addToHistory: (state, action: PayloadAction<any>) => {
      state.history = state.history.slice(0, state.historyIndex + 1)
      state.history.push(action.payload)
      state.historyIndex = state.history.length - 1
    },
    undo: (state) => {
      if (state.historyIndex > 0) {
        state.historyIndex--
      }
    },
    redo: (state) => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++
      }
    },
  },
})

export const {
  addLayer,
  removeLayer,
  updateLayer,
  setActiveLayer,
  reorderLayers,
  setZoom,
  setPan,
  setCanvasDimensions,
  setFabricInstance,
  setSelectedTool,
  updateBrushSettings,
  setIsDrawing,
  addToHistory,
  undo,
  redo,
} = canvasSlice.actions

export default canvasSlice.reducer
