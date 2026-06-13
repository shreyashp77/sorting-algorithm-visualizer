import type { SortStep } from '../types';

export async function insertionSort(
  yieldStep: (step: SortStep) => void,
  arr: number[],
  delay: number
): Promise<number[]> {
  const a = [...arr];
  const n = a.length;

  // First element is trivially sorted
  if (n > 0) {
    yieldStep({ type: 'sorted', index: 0, array: [...a] });
    await sleep(delay);
  }

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    // Shift elements greater than key one position to the right
    while (j >= 0 && a[j] > key) {
      yieldStep({ type: 'compare', indices: [j, j + 1], array: [...a] });
      await sleep(delay);

      a[j + 1] = a[j];
      yieldStep({ type: 'swap', indices: [j, j + 1], array: [...a] });
      await sleep(delay);

      j--;
    }

    a[j + 1] = key;
    yieldStep({ type: 'sorted', index: i, array: [...a] });
    await sleep(delay);
  }

  yieldStep({ type: 'done', array: [...a] });
  return a;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
