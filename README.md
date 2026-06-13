# 🎓 Sorting Algorithm Visualizer

An interactive, kid-friendly visualization of sorting algorithms built with React, TypeScript, and Vite. Watch numbers sort in real-time with step-by-step controls, color-coded animations, and sound effects.

## ✨ Features

### Three Sorting Algorithms
- **🫧 Bubble Sort** — Compares adjacent neighbors and swaps them if they're in the wrong order. The biggest numbers "bubble up" to their correct positions.
- **🔍 Selection Sort** — Scans the unsorted portion to find the smallest element, then places it at the front. Builds the sorted list one element at a time.
- **🃏 Insertion Sort** — Takes one element at a time and slides it into the correct position among already-sorted elements, like sorting a hand of playing cards.

### Interactive Controls
- **▶️ Play / ⏸ Pause** — Auto-advance through sort steps
- **⏮ Step Back / ⏭ Step Forward** — Manually navigate through each step
- **🐢/🐇 Speed Slider** — Adjust animation speed from slow (learning mode) to fast
- **🎲 Generate New Array** — Create a fresh random array and start sorting
- **Size Slider (5–50)** — Adjust the number of bars

### Visual Feedback
- **Color-coded states** — Yellow (comparing), Red (swapping), Green (sorted), Blue (default)
- **Bounce animation** — Bars physically bounce when swapped
- **Glow animation** — Sorted bars pulse with a green glow
- **Per-step descriptions** — Algorithm-specific, kid-friendly text explains what's happening at each step

### Sound Effects
- Unique audio tones for compare, swap, sorted, and done steps
- Toggle sound on/off with the 🔊/🔇 button

## 🛠 Tech Stack

- **React 19** — UI framework
- **TypeScript** — Type-safe development
- **Vite 8** — Fast build tool and dev server
- **CSS Animations** — Bounce and glow effects (no animation libraries)
- **Web Audio API** — Sound effects

## 📦 Project Structure

```
sorting-visualizer/
├── src/
│   ├── types/index.ts          # Shared types (Algorithm, SortStep)
│   ├── algorithms/
│   │   ├── bubbleSort.ts       # Bubble Sort implementation
│   │   ├── selectionSort.ts    # Selection Sort implementation
│   │   └── insertionSort.ts    # Insertion Sort implementation
│   ├── hooks/
│   │   ├── useArray.ts         # Array state management
│   │   ├── useSort.ts          # Sort orchestration
│   │   └── useSoundEffect.ts   # Sound effect triggering
│   ├── utils/
│   │   └── sound.ts            # Web Audio API sound utility
│   ├── components/
│   │   ├── App.tsx             # Main layout and orchestration
│   │   ├── Visualizer.tsx      # Bar rendering and color state
│   │   ├── Bar.tsx             # Individual bar with animations
│   │   ├── Controls.tsx        # Play/pause/step/speed/sound controls
│   │   ├── AlgorithmSelector.tsx # Algorithm picker
│   │   ├── ArrayGenerator.tsx  # Size slider + regenerate button
│   │   ├── Legend.tsx          # Color key display
│   │   └── StepInfo.tsx        # Step counter and description
│   ├── main.tsx                # React root render
│   ├── index.css               # Global styles and animations
│   └── App.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd sorting-visualizer

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build

```bash
# Type-check and build for production
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 How It Works

### Algorithm Interface
All sorting algorithms follow a consistent async generator pattern:

```typescript
async function algo(
  yieldStep: (step: SortStep) => void,
  arr: number[],
  delay: number
): Promise<number[]>
```

Each algorithm receives a `yieldStep` callback and yields `SortStep` events with array snapshots at each step. This decouples the sorting logic from the UI rendering.

### SortStep Types
```typescript
type SortStep =
  | { type: 'compare'; indices: [number, number]; array: number[] }
  | { type: 'swap'; indices: [number, number]; array: number[] }
  | { type: 'sorted'; index: number; array: number[] }
  | { type: 'done'; array: number[] };
```

Every step carries a full `array` snapshot, allowing the visualizer to render exact bar positions without tracking intermediate state.

### Color Coding
| State | Color | Hex |
|-------|-------|-----|
| Comparing | Yellow | `#F5A623` |
| Swapping | Red | `#E74C3C` |
| Sorted | Green | `#2ECC71` |
| Default | Blue | `#4A90D9` |

## 📜 License

MIT
