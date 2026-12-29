#!/usr/bin/env python3
"""Real terminal session of the libraries lesson: venv, pip install, run. usage: python3 python/pip_session.py <path to python>
Writes python/pip_session.json; then run python/run_all.py so that outputs.js contains it."""
import json, os, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); PY = sys.argv[1]; tmp = tempfile.mkdtemp()
shutil.copy(HERE + '/pip/receipt.py', tmp)
env = dict(os.environ, NO_COLOR='1', PYTHON_COLORS='0', TERM='dumb', PIP_DISABLE_PIP_VERSION_CHECK='1', PIP_PROGRESS_BAR='off', PIP_NO_CACHE_DIR='1')
sh = lambda c: subprocess.run(['bash', '-c', c], cwd=tmp, env=env, capture_output=True, text=True)
before = subprocess.run([PY, 'receipt.py'], cwd=tmp, env=env, capture_output=True, text=True)
assert subprocess.run([PY, '-m', 'venv', '.venv'], cwd=tmp).returncode == 0
act = 'source .venv/bin/activate && '
pip = sh(act + 'python -m pip install cowsay'); run = sh(act + 'python receipt.py')
assert pip.returncode == 0 and run.returncode == 0, (pip, run)
res = {'code': open(HERE + '/pip/receipt.py').read().rstrip(), 'before': before.stderr.replace(tmp + '/', '').rstrip(), 'pip': pip.stdout.rstrip().split('\n'), 'run': run.stdout.rstrip('\n').split('\n')}
json.dump(res, open(HERE + '/pip_session.json', 'w'), indent=1); shutil.rmtree(tmp); print(json.dumps(res, indent=1))
