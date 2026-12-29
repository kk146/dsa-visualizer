export function bubbleSortSteps(input) {
  const arr = [...input];
  const steps = [{ array: [...arr], active: [], swapped: false, note: 'Initial array' }];
  for (let i = 0; i < arr.length; i += 1) {
    for (let j = 0; j < arr.length - i - 1; j += 1) {
      const swap = arr[j] > arr[j + 1];
      steps.push({ array: [...arr], active: [j, j + 1], swapped: swap, note: swap ? `Swap ${arr[j]} and ${arr[j + 1]}` : `Keep ${arr[j]} and ${arr[j + 1]}` });
      if (swap) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
  steps.push({ array: [...arr], active: [], swapped: false, note: 'Sorted' });
  return steps;
}

export function insertionSortSteps(input) {
  const arr = [...input];
  const steps = [{ array: [...arr], active: [], note: 'Initial array' }];
  for (let i = 1; i < arr.length; i += 1) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      steps.push({ array: [...arr], active: [j, j + 1], note: `Shift ${arr[j]} right` });
      j -= 1;
    }
    arr[j + 1] = key;
    steps.push({ array: [...arr], active: [j + 1], note: `Insert ${key}` });
  }
  steps.push({ array: [...arr], active: [], note: 'Sorted' });
  return steps;
}

export function binarySearchSteps(sortedInput, target) {
  const steps = [];
  let lo = 0;
  let hi = sortedInput.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const val = sortedInput[mid];
    if (val === target) {
      steps.push({ lo, mid, hi, found: true, index: mid, note: `Found ${target} at index ${mid}` });
      return steps;
    }
    steps.push({ lo, mid, hi, found: false, note: val < target ? `${val} < ${target}, search right` : `${val} > ${target}, search left` });
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  steps.push({ lo, mid: -1, hi, found: false, index: -1, note: `${target} not found` });
  return steps;
}

export function bfsSteps(adj, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  const steps = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const next of adj[node] ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
    steps.push({ current: node, queue: [...queue], order: [...order] });
  }
  return steps;
}
