import { useState, useCallback } from 'react';

export function useArray(defaultSize: number = 20) {
  const generateArray = useCallback((size: number) => {
    const arr: number[] = [];
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(Math.random() * 95) + 5); // 5-99
    }
    return arr;
  }, []);

  const [arraySize, setArraySize] = useState(defaultSize);
  const [array, setArray] = useState<number[]>(() => generateArray(defaultSize));

  // Expose a getter so callers can get the current array synchronously
  const getCurrentArray = useCallback(() => array, []);

  const regenerate = useCallback(() => {
    setArray(generateArray(arraySize));
  }, [arraySize, generateArray]);

  const updateSize = useCallback((size: number) => {
    setArraySize(size);
    setArray(generateArray(size));
  }, [generateArray]);

  return { array, arraySize, setArraySize, setArray, regenerate, updateSize, generateArray, getCurrentArray };
}
