import React, { useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  SparklesIcon, 
  PhotoIcon, 
  AdjustmentsHorizontalIcon,
  ArrowPathIcon 
} from '@heroicons/react/24/outline'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { generateImage, setCurrentRequest } from '../../store/slices/aiGenerationSlice'
import { addNotification } from '../../store/slices/uiSlice'
import Button from '../UI/Button'
import Slider from '../UI/Slider'
import Select from '../UI/Select'
import TextArea from '../UI/TextArea'
import ProgressBar from '../UI/ProgressBar'

const GenerationPanel: React.FC = () => {
  const dispatch = useAppDispatch()
  const { isGenerating, progress } = useAppSelector((state) => state.aiGeneration)
  
  const [prompt, setPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [style, setStyle] = useState('photorealistic')
  const [dimensions, setDimensions] = useState({ width: 1024, height: 1024 })
  const [steps, setSteps] = useState(30)
  const [guidance, setGuidance] = useState(7.5)
  const [seed, setSeed] = useState<number | undefined>(undefined)

  const styleOptions = useMemo(() => [
    { value: 'photorealistic', label: 'Photorealistic' },
    { value: 'artistic', label: 'Artistic' },
    { value: 'anime', label: 'Anime' },
    { value: 'digital-art', label: 'Digital Art' },
    { value: 'oil-painting', label: 'Oil Painting' },
    { value: 'watercolor', label: 'Watercolor' },
    { value: 'sketch', label: 'Sketch' },
    { value: 'pop-art', label: 'Pop Art' },
  ], [])

  const dimensionPresets = useMemo(() => [
    { label: 'Square', value: { width: 1024, height: 1024 } },
    { label: 'Portrait', value: { width: 768, height: 1024 } },
    { label: 'Landscape', value: { width: 1024, height: 768 } },
    { label: 'Wide', value: { width: 1536, height: 768 } },
    { label: 'Ultra Wide', value: { width: 1920, height: 1080 } },
  ], [])

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      dispatch(addNotification({
        type: 'error',
        title: 'Prompt Required',
        message: 'Please enter a prompt to generate an image.',
      }))
      return
    }

    const request = {
      prompt: prompt.trim(),
      negativePrompt: negativePrompt.trim() || undefined,
      style,
      dimensions,
      steps,
      guidance,
      seed,
    }

    dispatch(setCurrentRequest({
      ...request,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    }))

    try {
      await dispatch(generateImage(request)).unwrap()
      dispatch(addNotification({
        type: 'success',
        title: 'Image Generated',
        message: 'Your image has been generated successfully!',
      }))
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        title: 'Generation Failed',
        message: error instanceof Error ? error.message : 'Failed to generate image',
      }))
    }
  }, [prompt, negativePrompt, style, dimensions, steps, guidance, seed, dispatch])

  const randomizeSeed = useCallback(() => {
    setSeed(Math.floor(Math.random() * 1000000))
  }, [])

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <SparklesIcon className="w-6 h-6 text-purple-400" />
        <h2 className="text-xl font-bold text-white">AI Generation</h2>
      </div>

      {/* Prompt Input */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          Prompt
        </label>
        <TextArea
          value={prompt}
          onChange={setPrompt}
          placeholder="Describe the image you want to generate..."
          rows={4}
          className="w-full"
        />
      </div>

      {/* Negative Prompt */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          Negative Prompt (Optional)
        </label>
        <TextArea
          value={negativePrompt}
          onChange={setNegativePrompt}
          placeholder="What you don't want in the image..."
          rows={2}
          className="w-full"
        />
      </div>

      {/* Style Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          Style
        </label>
        <Select
          value={style}
          onChange={setStyle}
          options={styleOptions}
        />
      </div>

      {/* Dimensions */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          Dimensions
        </label>
        <div className="grid grid-cols-2 gap-2">
          {dimensionPresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => setDimensions(preset.value)}
              className={`
                p-3 rounded-lg border transition-all text-sm
                ${dimensions.width === preset.value.width && dimensions.height === preset.value.height
                  ? 'border-purple-500 bg-purple-500/20 text-white'
                  : 'border-gray-600 bg-gray-800 text-gray-300 hover:border-gray-500'
                }
              `}
            >
              {preset.label}
              <div className="text-xs text-gray-400 mt-1">
                {preset.value.width} × {preset.value.height}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Settings */}
      <motion.div
        initial={false}
        className="space-y-4"
      >
        <div className="flex items-center space-x-2 text-gray-300">
          <AdjustmentsHorizontalIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Advanced Settings</span>
        </div>

        <div className="space-y-4 pl-7">
          <Slider
            label="Steps"
            value={steps}
            onChange={setSteps}
            min={10}
            max={100}
            step={1}
            description="More steps = higher quality, longer generation time"
          />

          <Slider
            label="Guidance Scale"
            value={guidance}
            onChange={setGuidance}
            min={1}
            max={20}
            step={0.5}
            description="How closely to follow the prompt"
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-300">Seed</label>
              <button
                onClick={randomizeSeed}
                className="p-1 rounded hover:bg-gray-700 transition-colors"
                title="Randomize seed"
              >
                <ArrowPathIcon className="w-4 h-4" />
              </button>
            </div>
            <input
              type="number"
              value={seed || ''}
              onChange={(e) => setSeed(e.target.value ? parseInt(e.target.value) : undefined)}
              placeholder="Random"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
            />
            <p className="text-xs text-gray-400">Leave empty for random seed</p>
          </div>
        </div>
      </motion.div>

      {/* Generation Progress */}
      {isGenerating && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-300">Generating...</span>
            <span className="text-purple-400">{progress}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>
      )}

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={isGenerating || !prompt.trim()}
        className="w-full ai-button"
        size="lg"
      >
        <div className="flex items-center justify-center space-x-2">
          <PhotoIcon className="w-5 h-5" />
          <span>{isGenerating ? 'Generating...' : 'Generate Image'}</span>
        </div>
      </Button>
    </div>
  )
}

export default GenerationPanel
