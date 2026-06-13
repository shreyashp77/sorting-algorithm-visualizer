import type { SortStep } from '../types';

export async function bubbleSort(
  yieldStep: (step: SortStep) => void,
  arr: number[],
  delay: number
): Promise<number[]> {
  const a = [...arr];
  const n = a.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      // Compare step
      yieldStep({ type: 'compare', indices: [j, j + 1], array: [...a] });
      await sleep(delay);

      if (a[j] > a[j + 1]) {
        // Swap step
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        yieldStep({ type: 'swap', indices: [j, j + 1], array: [...a] });
        swapped = true;
        await sleep(delay);
      }
    }

    // Mark the last element of this pass as sorted
    yieldStep({ type: 'sorted', index: n - i - 1, array: [...a] });
    await sleep(delay);

    // If no swaps, array is sorted
    if (!swapped) {
      // Mark all remaining as sorted
      for (let k = 0; k < n - i - 1; k++) {
        yieldStep({ type: 'sorted', index: k, array: [...a] });
      }
      break;
    }
  }

  // Mark first element as sorted
  if (n > 0) {
    yieldStep({ type: 'sorted', index: 0, array: [...a] });
  }

  yieldStep({ type: 'done', array: [...a] });
  return a;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
