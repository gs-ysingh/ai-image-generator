import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'

export interface GenerationRequest {
  id: string
  prompt: string
  negativePrompt?: string
  style: string
  dimensions: { width: number; height: number }
  steps: number
  guidance: number
  seed?: number
  timestamp: number
}

export interface GeneratedImage {
  id: string
  url: string
  prompt: string
  metadata: {
    style: string
    dimensions: { width: number; height: number }
    steps: number
    guidance: number
    seed: number
    timestamp: number
  }
}

interface AIGenerationState {
  currentRequest: GenerationRequest | null
  generations: GeneratedImage[]
  isGenerating: boolean
  isStreaming: boolean
  progress: number
  history: GenerationRequest[]
  error: string | null
  queue: GenerationRequest[]
}

const initialState: AIGenerationState = {
  currentRequest: null,
  generations: [],
  isGenerating: false,
  isStreaming: false,
  progress: 0,
  history: [],
  error: null,
  queue: [],
}

// Async thunk for image generation (placeholder - replace with actual API)
export const generateImage = createAsyncThunk(
  'aiGeneration/generateImage',
  async (request: Omit<GenerationRequest, 'id' | 'timestamp'>) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const generatedImage: GeneratedImage = {
      id: crypto.randomUUID(),
      url: `https://picsum.photos/${request.dimensions.width}/${request.dimensions.height}?random=${Date.now()}`,
      prompt: request.prompt,
      metadata: {
        ...request,
        seed: request.seed || Math.floor(Math.random() * 1000000),
        timestamp: Date.now(),
      },
    }
    
    return generatedImage
  }
)

const aiGenerationSlice = createSlice({
  name: 'aiGeneration',
  initialState,
  reducers: {
    setCurrentRequest: (state, action: PayloadAction<GenerationRequest>) => {
      state.currentRequest = action.payload
    },
    addToQueue: (state, action: PayloadAction<GenerationRequest>) => {
      state.queue.push(action.payload)
    },
    removeFromQueue: (state, action: PayloadAction<string>) => {
      state.queue = state.queue.filter(req => req.id !== action.payload)
    },
    updateProgress: (state, action: PayloadAction<number>) => {
      state.progress = action.payload
    },
    setStreaming: (state, action: PayloadAction<boolean>) => {
      state.isStreaming = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    removeGeneration: (state, action: PayloadAction<string>) => {
      state.generations = state.generations.filter(gen => gen.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(generateImage.pending, (state) => {
        state.isGenerating = true
        state.progress = 0
        state.error = null
      })
      .addCase(generateImage.fulfilled, (state, action) => {
        state.isGenerating = false
        state.progress = 100
        state.generations.unshift(action.payload)
        if (state.currentRequest) {
          state.history.unshift(state.currentRequest)
        }
        state.currentRequest = null
      })
      .addCase(generateImage.rejected, (state, action) => {
        state.isGenerating = false
        state.progress = 0
        state.error = action.error.message || 'Generation failed'
      })
  },
})

export const {
  setCurrentRequest,
  addToQueue,
  removeFromQueue,
  updateProgress,
  setStreaming,
  clearError,
  removeGeneration,
} = aiGenerationSlice.actions

export default aiGenerationSlice.reducer
