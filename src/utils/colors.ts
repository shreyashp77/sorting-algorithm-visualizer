export const COLORS = {
  default: '#4A90D9',       // Blue - unsorted
  comparing: '#F5A623',     // Yellow - being compared
  swapping: '#E74C3C',      // Red - being swapped
  sorted: '#2ECC71',        // Green - in final position
  pivot: '#9B59B6',         // Purple - pivot element (for future)
  background: '#1A1A2E',    // Dark background
  barGradient: ['#4A90D9', '#6C5CE7'], // Bar gradient colors
};

export function getBarColor(
  index: number,
  sortedIndices: Set<number>,
  comparingIndices: Set<number>,
  swappingIndices: Set<number>
): string {
  if (swappingIndices.has(index)) return COLORS.swapping;
  if (comparingIndices.has(index)) return COLORS.comparing;
  if (sortedIndices.has(index)) return COLORS.sorted;
  return COLORS.default;
}
