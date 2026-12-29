// Terminal lines of a lesson, built from the real runs of python/outputs.js (never typed by hand).
//   const { src, out, lines, run, done, TYPE, POP, BAD } = lessonRuns(PY, 'order.py');
// Questions of input( ) are found with the answers saved by python/run_all.py ("typed"): the prompt shows, waits, then the answer is typed.
export const ASK = 3.6;   // beats taken by one question: prompt, pause, answer
export function lessonRuns(PY, FILE) {
  const RUN = `python ${FILE}`, src = (f) => PY.code[f], out = (f) => PY.files[f].out.split('\n');
  function lines(f, at, o = {}) {
    let t = at; const todo = [...(PY.files[f].typed || [])];
    let err = false;   // with { k: 'err' }, only the error itself is red: what the program showed before stays white
    return out(f).map((s) => {
      if (/^(Traceback|  File )/.test(s)) err = true;
      const ask = todo.length && s.endsWith(todo[0]) && /[?:] ?$/.test(s.slice(0, -todo[0].length)), l = ask ? { k: 'ask', s, ans: todo.shift(), at: t, done: o.done } : { k: o.k === 'err' && !err ? 'out' : o.k || 'out', s, at: t };
      t += ask ? o.ask || ASK : o.k === 'err' && err ? 0 : o.step === undefined ? 0.5 : o.step; return l;
    });
  }
  return { RUN, src, out, lines,
    run: (f, at = 0.6, o = {}) => [{ k: 'cmd', s: RUN, at, dur: 2 }, ...lines(f, at + 2.8, o)],
    done: (f, o = {}) => [{ k: 'cmd', s: RUN, done: 1 }, ...lines(f, -99, { ...o, done: 1 })],
    TYPE: (at, len, n = 16) => [at, 'typing', 'type', { n, len }], POP: (at, l = 'output') => [at, l, 'pop', { pitch: 'A5' }], BAD: (at) => [at, 'error', 'thud', { pitch: 'C3' }] };
}
