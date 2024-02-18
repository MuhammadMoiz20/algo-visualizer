export function* insertionSort(a) {
  a = a.slice();
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j-1] > a[j]) {
      yield { arr: a.slice(), highlight: { [j]: '#e44', [j-1]: '#e44' } };
      const t = a[j]; a[j] = a[j-1]; a[j-1] = t;
      j--;
    }
  }
  yield { arr: a.slice(), highlight: {} };
}
