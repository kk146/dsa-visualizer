export const meta = {
  id: 'monotonic-stack', name: 'Monotonic Stack', category: 'Hashing & Stacks',
  time: 'O(n)', space: 'O(n)', mode: 'cells',
  idea: 'Keep stack elements in decreasing order to find the Next Greater Element for every index in O(n).',
  pseudo: 'for i in 0..n-1:\n  while stack and a[i] > a[stack.top]:\n    ans[stack.pop()] = a[i]\n  stack.push(i)',
};
export function run(a = [4, 1, 5, 2, 7, 3]) {
  const st = [];
  const ans = Array(a.length).fill(-1);
  const steps = [];
  for (let i = 0; i < a.length; i++) {
    while (st.length && a[i] > a[st[st.length - 1]]) {
      const idx = st.pop();
      ans[idx] = a[i];
      steps.push({ values: [...ans], active: [idx, i], note: `NGE of ${a[idx]} is ${a[i]}` });
    }
    st.push(i);
    steps.push({ values: [...ans], active: [i], note: `Push index ${i} (val ${a[i]})` });
  }
  return steps;
}
