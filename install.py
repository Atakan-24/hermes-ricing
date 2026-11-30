#!/usr/bin/env python3
"""Install only the five standalone desktop plugin entry points."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import tempfile

IDS = ('abo-leiste', 'audio-regler', 'denk-skala', 'desert-matrix', 'kontext-anzeige')
SOURCE = Path(__file__).resolve().parent / 'plugins'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def atomic_write(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        temp = Path(stream.name)
        try:
            stream.write(data)
            stream.close()
            os.replace(temp, path)
        finally:
            temp.unlink(missing_ok=True)


def run(home, uninstall):
    root = home / 'desktop-plugins'
    manifest = home / 'hermes-ricing-installed.json'
    if home.is_symlink() or root.is_symlink() or manifest.is_symlink():
        raise ValueError('Refusing symbolic link at installation root')
    old = json.loads(manifest.read_text()) if manifest.exists() else {}
    if not isinstance(old, dict) or not set(old).issubset(IDS):
        raise ValueError('Invalid installation manifest')
    if uninstall and not old:
        return
    before = {}
    desired = {}
    for name in IDS:
        folder = root / name
        dest = folder / 'plugin.js'
        if folder.is_symlink() or dest.is_symlink():
            raise ValueError(f'Refusing symbolic link: {folder}')
        if folder.exists() and (not folder.is_dir() or any(p.name != 'plugin.js' for p in folder.iterdir())):
            raise ValueError(f'Unowned installation contents: {folder}')
        current = dest.read_bytes() if dest.exists() else None
        if name in old and (current is None or digest(current) != old[name]):
            raise ValueError(f'Installed entry point changed: {dest}')
        if name not in old and current is not None:
            raise ValueError(f'Existing unowned entry point: {dest}')
        before[dest] = current
        desired[dest] = None if uninstall else (SOURCE / name / 'plugin.js').read_bytes()
    home.mkdir(parents=True, exist_ok=True)
    root.mkdir(exist_ok=True)
    backup = Path(tempfile.mkdtemp(prefix='hermes-ricing-backup-', dir=home))
    for dest, current in before.items():
        if current is not None:
            (backup / (dest.parent.name + '.js')).write_bytes(current)
    previous_manifest = manifest.read_bytes() if manifest.exists() else None
    if previous_manifest is not None:
        (backup / manifest.name).write_bytes(previous_manifest)
    changed = []
    try:
        for dest, data in desired.items():
            if data is None:
                if dest.exists():
                    dest.unlink()
                    changed.append(dest)
            else:
                dest.parent.mkdir(exist_ok=True)
                atomic_write(dest, data)
                changed.append(dest)
        if uninstall:
            manifest.unlink()
        else:
            entries = {p.parent.name: digest(v) for p, v in desired.items()}
            atomic_write(manifest, (json.dumps(entries, indent=2) + '\n').encode())
    except Exception:
        for dest in reversed(changed):
            current = before[dest]
            if current is None:
                dest.unlink(missing_ok=True)
            else:
                atomic_write(dest, current)
        if previous_manifest is None:
            manifest.unlink(missing_ok=True)
        else:
            atomic_write(manifest, previous_manifest)
        raise
    print(f'Backup: {backup}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['install', 'uninstall'])
    parser.add_argument('--hermes-home', type=Path, default=Path(os.environ.get('HERMES_HOME', Path.home() / '.hermes')))
    args = parser.parse_args()
    try:
        run(args.hermes_home, args.action == 'uninstall')
    except (OSError, ValueError) as error:
        parser.exit(1, f'{error}\n')
