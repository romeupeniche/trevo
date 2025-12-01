import { useState, useCallback } from "react";

/**
 * Custom hook to cycle through an array of options.
 *
 * @param items The array of values to cycle through.
 * @param initialIndex The starting index (defaults to 0).
 * @returns An array containing: [current value, function to advance to the next value, current index]
 */
function useCycleState<T>(
  items: T[],
  initialIndex: number = 0
): [T, () => void, number] {
  if (items.length === 0) {
    throw new Error("O array 'items' não pode ser vazio para useCycleState.");
  }

  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const cycleToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  }, [items.length]);

  return [items[currentIndex], cycleToNext, currentIndex];
}

export default useCycleState;
