// merge sort, yields the array state as it merges
export function* mergeSort(a) {
  a = a.slice();
  yield* _mergeSort(a, 0, a.length - 1);
  yield { arr: a.slice(), highlight: {} };

  function* _mergeSort(arr, lo, hi) {
    if (lo >= hi) return;
    const mid = (lo + hi) >> 1;
    yield* _mergeSort(arr, lo, mid);
    yield* _mergeSort(arr, mid+1, hi);
    yield* _merge(arr, lo, mid, hi);
  }

  function* _merge(arr, lo, mid, hi) {
    const left = arr.slice(lo, mid+1);
    const right = arr.slice(mid+1, hi+1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) arr[k++] = left[i++];
      else arr[k++] = right[j++];
      yield { arr: arr.slice(), highlight: { [k-1]: '#fa0' } };
    }
    while (i < left.length) { arr[k++] = left[i++]; yield { arr: arr.slice(), highlight: { [k-1]: '#fa0' } }; }
    while (j < right.length) { arr[k++] = right[j++]; yield { arr: arr.slice(), highlight: { [k-1]: '#fa0' } }; }
  }
}
