export function* selectionSort(a) {
  a = a.slice();
  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      yield { arr: a.slice(), highlight: { [min]: '#fa0', [j]: '#e44' } };
      if (a[j] < a[min]) min = j;
    }
    const t = a[i]; a[i] = a[min]; a[min] = t;
    yield { arr: a.slice(), highlight: { [i]: '#0c0' } };
  }
  yield { arr: a.slice(), highlight: {} };
}
