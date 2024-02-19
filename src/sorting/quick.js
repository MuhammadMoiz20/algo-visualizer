export function* quickSort(a) {
  a = a.slice();
  yield* _qs(a, 0, a.length - 1);
  yield { arr: a.slice(), highlight: {} };

  function* _qs(arr, lo, hi) {
    if (lo >= hi) return;
    const pivot = arr[hi];
    let i = lo;
    for (let j = lo; j < hi; j++) {
      yield { arr: arr.slice(), highlight: { [j]: '#e44', [hi]: '#fa0' } };
      if (arr[j] < pivot) {
        const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        i++;
      }
    }
    const t = arr[i]; arr[i] = arr[hi]; arr[hi] = t;
    yield { arr: arr.slice(), highlight: { [i]: '#0c0' } };
    yield* _qs(arr, lo, i-1);
    yield* _qs(arr, i+1, hi);
  }
}
