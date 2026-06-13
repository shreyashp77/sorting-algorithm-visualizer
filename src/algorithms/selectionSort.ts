import type { SortStep } from '../types';

export async function selectionSort(
  yieldStep: (step: SortStep) => void,
  arr: number[],
  delay: number
): Promise<number[]> {
  const a = [...arr];
  const n = a.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    // Find the minimum element in the unsorted portion
    for (let j = i + 1; j < n; j++) {
      yieldStep({ type: 'compare', indices: [j, minIdx], array: [...a] });
      await sleep(delay);

      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }

    // Swap the found minimum with the first unsorted element
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      yieldStep({ type: 'swap', indices: [i, minIdx], array: [...a] });
      await sleep(delay);
    }

    // Mark the current position as sorted
    yieldStep({ type: 'sorted', index: i, array: [...a] });
    await sleep(delay);
  }

  // Mark the last element as sorted
  if (n > 0) {
    yieldStep({ type: 'sorted', index: n - 1, array: [...a] });
  }

  yieldStep({ type: 'done', array: [...a] });
  return a;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
