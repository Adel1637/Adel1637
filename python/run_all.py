#!/usr/bin/env python3
"""Run every lesson file in a real terminal (pty) and save exactly what Python prints.
usage: python3 python/run_all.py [path to python] [lesson prefixes, e.g. 04,05: only these are run again]   -> python/outputs.json
The videos show these outputs, errors included: nothing is typed by hand. Only the folder is removed from the file paths."""
import glob, json, os, pty, select, subprocess, sys, tempfile, shutil, time
HERE = os.path.dirname(os.path.abspath(__file__))
PY = sys.argv[1] if len(sys.argv) > 1 else sys.executable
TYPED = {'03_input.py': ['Sara', '2'], '03_error.py': ['2'], '03_challenge.py': ['24', '3'], '03_first.py': ['Sara'], '03_nospace.py': ['Sara'], '03_text.py': ['2'], '03_int.py': ['2'], '03_type.py': ['2'],
         '03_fixed.py': ['2'], '03_half_error.py': ['2.5'], '03_float.py': ['2.5'], '05_while.py': ['Latte', 'Tea', 'done'],
         '09_errors.py': ['two', '2'], '09_error.py': ['two'], '09_challenge.py': ['Juice'], '12_cafe.py': ['latte', 'juice', 'cake', 'done'],
         '09_first.py': ['two'], '09_first_ok.py': ['2'], '09_challenge_ok.py': ['Latte'], '09_bare.py': ['2'], '09_typo_error.py': ['2'],
         '12_order.py': ['latte', 'juice', 'cake', 'done'], '12_unknown_error.py': ['latte', 'juice', 'done'], '12_challenge.py': ['juice', 'cake', 'latte', 'done']}
# files that must be there before the run (what an earlier program of the lesson wrote)
PREP = {f: {'receipt.txt': 'Latte\nCake\n'} for f in ('10_read.py', '10_lines.py', '10_erase.py', '10_add.py', '10_fixed.py', '10_error.py')} | {'10_challenge_again.py': {'sales.txt': '7.50\n'}}
ENDLESS = {'05_endless.py': 8}      # never stops: Ctrl + C is sent after a moment, the first lines are kept
SILENT = ('05_error.py', '08_error.py')   # silent bugs: no message

# the file name shown on screen in each lesson: errors must quote the same name
SHOWN = {'01': 'first_program.py', '02': 'order.py', '03': 'order.py', '04': 'discount.py', '05': 'loyalty.py', '06': 'order.py', '07': 'menu.py',
         '08': 'cafe.py', '09': 'order.py', '10': 'receipt.py', '11': 'receipt.py', '12': 'cafe.py'}

def run(name, cwd):
    shown = 'random.py' if name == '11_shadow_error.py' else SHOWN[name[:2]]
    for t in glob.glob(cwd + '/*.txt'): os.remove(t)
    for t, c in PREP.get(name, {}).items(): open(os.path.join(cwd, t), 'w').write(c)
    shutil.copy(os.path.join(cwd, name), os.path.join(cwd, shown))
    m, s = pty.openpty()
    env = dict(os.environ, NO_COLOR='1', PYTHON_COLORS='0', TERM='dumb', PYTHONDONTWRITEBYTECODE='1')
    p = subprocess.Popen([PY, shown], cwd=cwd, stdin=s, stdout=s, stderr=s, env=env, close_fds=True); os.close(s)
    out, todo, end = b'', list(TYPED.get(name, [])), time.time() + 15
    while time.time() < end:
        if name in ENDLESS and len(out) > 3000: os.write(m, b'\x03'); break
        r, _, _ = select.select([m], [], [], 0.15)
        if r:
            try: d = os.read(m, 4096)
            except OSError: break
            if not d: break
            out += d
        elif todo: os.write(m, (todo.pop(0) + '\n').encode())
        elif p.poll() is not None: break
    if name in ENDLESS: p.send_signal(2)
    p.wait(timeout=5); os.close(m); os.remove(os.path.join(cwd, shown))
    res = {'exit': p.returncode, 'out': out.decode(errors='replace').replace('\r\n', '\n').rstrip('\n')}
    if name in ENDLESS: res['out'] = '\n'.join(res['out'].split('\n')[:ENDLESS[name]])
    made = {os.path.basename(t): open(t).read() for t in glob.glob(cwd + '/*.txt')}
    if made: res['made'] = made      # text files present after the run
    return dict(res, typed=TYPED[name]) if name in TYPED else res

ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None
OLD = json.load(open(HERE + '/outputs.json')) if ONLY else None
tmp = tempfile.mkdtemp()
for f in glob.glob(HERE + '/code/*.py'): shutil.copy(f, tmp)
ver = subprocess.run([PY, '--version'], capture_output=True, text=True).stdout.strip()
res = {'python': ver, 'files': {}}
for f in sorted(os.listdir(tmp)):
    if not f[0].isdigit(): continue
    if ONLY and f[:2] not in ONLY: res['files'][f] = OLD['files'][f]; continue
    r = run(f, tmp); r['out'] = r['out'].replace(tmp + '/', ''); res['files'][f] = r
    want = ('_error.py' in f or f == '01_capital.py') and f not in SILENT
    assert f in ENDLESS or (r['exit'] != 0) == want, (f, r)
shutil.rmtree(tmp)
if os.path.exists(HERE + '/pip_session.json'): res['pip'] = json.load(open(HERE + '/pip_session.json'))      # written by python/pip_session.py
json.dump(res, open(HERE + '/outputs.json', 'w'), indent=1, ensure_ascii=False)
open(HERE + '/outputs.js', 'w').write('// Written by python/run_all.py: real outputs, do not edit.\nexport const PY = ' + json.dumps(dict(res, tools=open(HERE + '/code/cafe_tools.py').read().rstrip(), code={f: open(HERE + '/code/' + f).read().rstrip() for f in res['files']}), ensure_ascii=False, indent=1) + ';\n')
print(ver, len(res['files']), 'files, all as expected')
