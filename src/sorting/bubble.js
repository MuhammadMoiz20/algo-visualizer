export function* bubbleSort(a) {
  a = a.slice();
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      yield { arr: a.slice(), highlight: { [j]: '#e44', [j+1]: '#e44' } };
      if (a[j] > a[j+1]) {
        const t = a[j]; a[j] = a[j+1]; a[j+1] = t;
        yield { arr: a.slice(), highlight: { [j]: '#fa0', [j+1]: '#fa0' } };
      }
    }
  }
  yield { arr: a.slice(), highlight: {} };
}
