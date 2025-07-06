<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Adobe Firefly GenAI Web App - Copilot Instructions

## Project Overview
This is a modern GenAI web application inspired by Adobe Firefly, built with React TypeScript and optimized for AI-powered image/video editing experiences.

## Architecture Principles
- **Functional Programming**: Use pure functions, immutable data structures, and functional composition
- **Performance First**: Optimize for real-time AI processing, lazy loading, and efficient rendering
- **Mobile-First UX**: Design responsive interfaces that work seamlessly across devices
- **Modular Design**: Create reusable, composable components for AI tools

## Code Guidelines
- Use TypeScript strictly with proper type definitions
- Implement functional programming patterns where applicable
- Optimize for performance with React.memo, useMemo, useCallback
- Follow atomic design principles for component structure
- Use modern React patterns (hooks, context, suspense)
- Implement proper error boundaries for AI operations
- Use Web Workers for heavy computations
- Implement progressive loading for media assets

## GenAI Specific Patterns
- Stream AI responses for better UX
- Implement proper loading states for AI operations
- Use optimistic updates for instant feedback
- Handle AI errors gracefully with fallbacks
- Implement proper caching for AI results
- Use WebSockets for real-time collaboration
- Implement proper state management for complex AI workflows

## Performance Considerations
- Lazy load AI models and heavy components
- Use virtual scrolling for large datasets
- Implement proper image/video optimization
- Use service workers for offline capabilities
- Implement proper memory management for canvas operations
