# Sorting Algorithm Visualizer — Project Architecture

## Tech Stack
- **Vite 8** + **React 19** + **TypeScript** (verbatimModuleSyntax)
- **Target**: Browser-only, no backend, no animation libraries
- **ESLint** configured, **tsconfig** uses `verbatimModuleSyntax` (all type imports use `import type`)

## Project Structure
```
sorting-visualizer/
├── src/
│   ├── types/index.ts          # Shared types: Algorithm, SortStep (discriminated union)
│   ├── algorithms/
│   │   ├── bubbleSort.ts       # ✅ Implemented — async generator
│   │   ├── selectionSort.ts    # ✅ Implemented — async generator
│   │   └── insertionSort.ts    # ✅ Implemented — async generator
│   ├── hooks/
│   │   ├── useSort.ts          # Sort orchestration: runSort(), play(), pause(), stepForward/Back(), auto-play loop
│   │   └── useArray.ts         # Array state: generateArray(), regenerate(), updateSize()
│   ├── components/
│   │   ├── App.tsx             # Main layout, step text computation (getStepText), useMemo for step info
│   │   ├── Visualizer.tsx      # Renders bars, computes color state from steps[currentStep] only
│   │   ├── Bar.tsx             # Individual bar: height %, conditional color, flex layout
│   │   ├── Controls.tsx        # Play/pause/step buttons, speed slider (🐢/🐇)
│   │   ├── AlgorithmSelector.tsx # Algorithm picker (bubble=active, selection/insertion=stubs)
│   │   ├── ArrayGenerator.tsx  # Size slider (5–50) + regenerate button
│   │   ├── Legend.tsx          # Color key display
│   │   └── StepInfo.tsx        # Step counter + description text
│   ├── main.tsx                # React root render
│   ├── index.css               # Global styles, range input styling
│   └── App.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── AGENTS.md
```

## Core Architecture

### Algorithm Interface
All algorithms follow the same async generator pattern:
```typescript
// Signature: async function algo(yieldStep: (step: SortStep) => void, arr: number[], delay: number): Promise<number[]>
```
- Receives a `yieldStep` callback — never manages its own state or animation
- Receives the original array (works on a local copy)
- Yields `SortStep` events with `array: number[]` snapshots at each step
- Delay parameter controls animation timing (0 = no delay, used for step collection)

### SortStep Discriminated Union
```typescript
type SortStep =
  | { type: 'compare'; indices: [number, number]; array: number[] }
  | { type: 'swap'; indices: [number, number]; array: number[] }
  | { type: 'sorted'; index: number; array: number[] }
  | { type: 'done'; array: number[] };
```
Every step carries `array: number[]` — a snapshot of the current array state at that moment. This allows the Visualizer to render bars in their correct positions without tracking intermediate state.

### Data Flow
```
App.tsx
  ├── useArray(20) → { array, arraySize, setArray, generateArray, regenerate, updateSize }
  ├── useSort() → { steps, currentStep, isPlaying, speed, isRunning, play, pause, stepForward, stepBack, runSort }
  ├── [algorithm] state → passed to runSort() and AlgorithmSelector
  └── getStepText(array, step) → useMemo → StepInfo display

runSort(algorithm, arr)
  → creates yieldStep callback that pushes to allSteps[]
  → calls bubbleSort(yieldStep, arr, 0) — collects ALL steps instantly (delay=0)
  → setSteps(allSteps), setCurrentStep(0), setIsPlaying(true)
  → auto-play useEffect advances currentStep every `speed` ms

Visualizer(array, currentStep, steps)
  → displayArray = steps[currentStep].array ?? array  ← per-step array snapshot
  → computes comparingIndices/swappingIndices/sortedIndices from steps[currentStep] ONLY
  → renders <Bar> for each element with height % and conditional color
  → color priority: isComparing (yellow) > isSwapping (red) > isSorted (green) > default (blue)
```

### Critical Implementation Details
- **Bar width**: `flex: '1 1 0'` with `minWidth: '4px'` — never `width: 100%` (causes overflow)
- **Visualizer container**: `maxWidth: '700px'`, `overflowX: 'auto'` — handles large arrays (50 bars)
- **Color state**: Computed from `steps[currentStep]` only — NOT accumulated across all steps (prevents stale colors)
- **Array state**: Each step carries its own `array` snapshot — Visualizer uses `steps[currentStep].array ?? array`
- **Stale closure prevention**: `handleGenerate` in App.tsx generates array synchronously via `generateArray(arraySize)` and passes `newArr` directly to both `setArray` and `runSort` — never relies on stale closure `array`
- **Double-run guard**: `useSort` uses `isRunningRef` (mutable ref, not state) to prevent concurrent sort executions
- **Auto-play loop**: `useEffect` fires on `[isPlaying, currentStep, steps.length]` — returns early if `!isPlaying`, `steps.length === 0`, or `currentStep >= steps.length - 1`

### Color Coding
| State | Color | Hex |
|-------|-------|-----|
| Comparing | Yellow | `#F5A623` |
| Swapping | Red | `#E74C3C` |
| Sorted | Green | `#2ECC71` |
| Default (unsorted) | Blue | `#4A90D9` |

## Build & Run
```bash
cd sorting-visualizer
npx tsc -b && vite build    # Build (must pass clean)
npx vite                    # Dev server on localhost:5173
```

## Phase Status
- ✅ **Phase 1**: Bubble Sort — fully functional with step-by-step controls, color-coded visualization
- ✅ **Phase 2**: Selection Sort + Insertion Sort implementations + algorithm switching + kid-friendly explanations
- ⬜ **Phase 3**: Animations (bounce/glow), sound effects, per-algorithm step descriptions
- ⬜ **Phase 4** (optional): Quick Sort, Merge Sort, side-by-side speed comparison

## Rules
- All type imports must use `import type` syntax (verbatimModuleSyntax)
- Algorithms must follow the `yieldStep` callback pattern — no direct DOM manipulation
- Visualizer color state is always computed from `steps[currentStep]` only
- When adding new algorithms, update `Algorithm` type in `src/types/index.ts` and add button in `AlgorithmSelector.tsx`
