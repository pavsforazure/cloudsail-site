"""Build the site from src/ and copy the result to the repo root, which Azure Static Web Apps serves.
Run from src/:  python3 deploy.py
Keeps .git, .github, src, README.md, CLAUDE.md and staticwebapp.config.json at the root untouched."""
import os, shutil, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
KEEP = {'.git', '.github', 'src', 'README.md', 'CLAUDE.md', 'staticwebapp.config.json', '.gitignore'}

os.chdir(HERE)
subprocess.run(['node', 'extract.js'], check=True)
subprocess.run(['python3', 'build.py'], check=True)

for name in os.listdir(ROOT):
    if name in KEEP:
        continue
    p = os.path.join(ROOT, name)
    shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)

dist = os.path.join(HERE, 'dist')
for name in os.listdir(dist):
    s, d = os.path.join(dist, name), os.path.join(ROOT, name)
    shutil.copytree(s, d) if os.path.isdir(s) else shutil.copy2(s, d)
shutil.rmtree(dist)
print('Deployed build to repo root')
