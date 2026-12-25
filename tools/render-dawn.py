"""Recréer le modèle du studio, le film muet et sa couverture depuis la racine du jeu."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

with tempfile.TemporaryDirectory() as work:
    subprocess.run(['blender', '-b', '--factory-startup', '--python-exit-code', '1',
                    '-P', 'tools/dawn-model.py', '--', work], check=True)
    subprocess.run([sys.executable, 'tools/dawn-render.py', work], check=True)
    shutil.copyfile(Path(work) / 'Le-chene-des-saisons.blend', 'kit/Studio.blend')
