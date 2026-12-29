export const meta = {
  id: 'valid-parentheses', name: 'Balanced Brackets Stack', category: 'Hashing & Stacks',
  time: 'O(n)', space: 'O(n)', mode: 'cells',
  idea: 'Push opening brackets onto a stack and verify every closing bracket matches the top element.',
  pseudo: 'for ch in s:\n  if opening: push(ch)\n  else if pop() != match(ch): return false\nreturn stack.empty()',
};
export function run(str = '{[()()]}') {
  const chars = [...str];
  const map = { ')': '(', ']': '[', '}': '{' };
  const st = [];
  const steps = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if ('([{'.includes(ch)) {
      st.push(ch);
      steps.push({ values: chars, active: [i], note: `Push '${ch}' → stack: [${st.join('')}]` });
    } else {
      const top = st.pop();
      const ok = top === map[ch];
      steps.push({ values: chars, active: [i], found: ok ? [i] : [], note: ok ? `Matched '${top}${ch}'` : `Mismatch for '${ch}'!` });
      if (!ok) return steps;
    }
  }
  steps.push({ values: chars, active: [], found: st.length === 0 ? chars.map((_, i) => i) : [], note: st.length === 0 ? 'Balanced! Stack is empty.' : 'Unbalanced!' });
  return steps;
}
