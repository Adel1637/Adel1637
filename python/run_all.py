#!/usr/bin/env python3
"""Run every lesson file in a real terminal (pty) and save exactly what Python prints.
usage: python3 python/run_all.py [path to python]   -> python/outputs.json
The videos show these outputs, errors included: nothing is typed by hand. Only the folder is removed from the file paths."""
import glob, json, os, pty, select, subprocess, sys, tempfile, shutil, time
HERE = os.path.dirname(os.path.abspath(__file__))
PY = sys.argv[1] if len(sys.argv) > 1 else sys.executable
TYPED = {'03_input.py': ['Sara', '2'], '03_error.py': ['2'], '03_challenge.py': ['24', '3'], '03_first.py': ['Sara'], '03_nospace.py': ['Sara'], '03_text.py': ['2'], '03_int.py': ['2'], '03_type.py': ['2'],
         '03_fixed.py': ['2'], '03_half_error.py': ['2.5'], '03_float.py': ['2.5'], '05_while.py': ['Latte', 'Tea', 'done'],
         '09_errors.py': ['two', '2'], '09_error.py': ['two'], '09_challenge.py': ['Juice'], '12_cafe.py': ['latte', 'juice', 'cake', 'done']}

# the file name shown on screen in each lesson: errors must quote the same name
SHOWN = {'01': 'first_program.py', '02': 'order.py', '03': 'order.py', '04': 'discount.py', '05': 'loyalty.py', '06': 'order.py', '07': 'menu.py',
         '08': 'cafe.py', '09': 'order.py', '10': 'receipt.py', '11': 'receipt.py', '12': 'cafe.py'}

def run(name, cwd):
    shown = SHOWN[name[:2]]; shutil.copy(os.path.join(cwd, name), os.path.join(cwd, shown))
    m, s = pty.openpty()
    env = dict(os.environ, NO_COLOR='1', PYTHON_COLORS='0', TERM='dumb', PYTHONDONTWRITEBYTECODE='1')
    p = subprocess.Popen([PY, shown], cwd=cwd, stdin=s, stdout=s, stderr=s, env=env, close_fds=True); os.close(s)
    out, todo, end = b'', list(TYPED.get(name, [])), time.time() + 15
    while time.time() < end:
        r, _, _ = select.select([m], [], [], 0.15)
        if r:
            try: d = os.read(m, 4096)
            except OSError: break
            if not d: break
            out += d
        elif todo: os.write(m, (todo.pop(0) + '\n').encode())
        elif p.poll() is not None: break
    p.wait(timeout=5); os.close(m)
    res = {'exit': p.returncode, 'out': out.decode().replace('\r\n', '\n').rstrip('\n')}
    return dict(res, typed=TYPED[name]) if name in TYPED else res

tmp = tempfile.mkdtemp()
for f in glob.glob(HERE + '/code/*.py'): shutil.copy(f, tmp)
ver = subprocess.run([PY, '--version'], capture_output=True, text=True).stdout.strip()
res = {'python': ver, 'files': {}}
for f in sorted(os.listdir(tmp)):
    if not f[0].isdigit(): continue
    r = run(f, tmp); r['out'] = r['out'].replace(tmp + '/', ''); res['files'][f] = r
    want = ('_error.py' in f or f == '01_capital.py') and f not in ('05_error.py', '08_error.py')          # those two are silent bugs: no message
    assert (r['exit'] != 0) == want, (f, r)
shutil.rmtree(tmp)
json.dump(res, open(HERE + '/outputs.json', 'w'), indent=1, ensure_ascii=False)
open(HERE + '/outputs.js', 'w').write('// Written by python/run_all.py: real outputs, do not edit.\nexport const PY = ' + json.dumps(dict(res, code={f: open(HERE + '/code/' + f).read().rstrip() for f in res['files']}), ensure_ascii=False, indent=1) + ';\n')
print(ver, len(res['files']), 'files, all as expected')
