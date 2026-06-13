export type Algorithm = 'bubble' | 'selection' | 'insertion';

export type SortStep =
  | { type: 'compare'; indices: [number, number]; array: number[] }
  | { type: 'swap'; indices: [number, number]; array: number[] }
  | { type: 'sorted'; index: number; array: number[] }
  | { type: 'done'; array: number[] };
