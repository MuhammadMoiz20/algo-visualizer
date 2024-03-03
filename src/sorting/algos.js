import { bubbleSort } from './bubble';
import { selectionSort } from './selection';
import { insertionSort } from './insertion';
import { mergeSort } from './merge';
import { quickSort } from './quick';

export const ALGOS = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
};
