#!/usr/bin/env python3
"""Write account quotas for the local Hermes Ricing plugin. No inference calls."""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

PROVIDERS = ('openai-codex', 'claude-subscription-directsdk-experimental')
LABELS = {'session', 'current session', 'weekly', 'current week'}
CACHE = 'subscription-limits.json'


def timestamp(value):
    try:
        dt = datetime.fromisoformat(value.replace('Z', '+00:00'))
        return dt if dt.utcoffset() is not None else None
    except (ValueError, AttributeError):
        return None


def usage(hermes, provider):
    try:
        result = subprocess.run(
            [hermes, '-p', 'default', 'usage', '--provider', provider, '--json'],
            capture_output=True, text=True, timeout=35,
        )
        payload = json.loads(result.stdout) if result.stdout.strip() and result.returncode == 0 else {}
        if not isinstance(payload, dict) or payload.get('provider', provider) != provider:
            return {'status': 'unavailable'}
        reason = str(payload.get('unavailable_reason', '')).lower()
        if 'no claude subscription login found' in reason or (
            result.returncode and 'no credential is configured' in result.stderr.lower()
        ):
            return {'status': 'login_required'}
        stamp = timestamp(payload.get('fetched_at'))
        now = datetime.now(timezone.utc)
        if not stamp or not 0 <= (now - stamp).total_seconds() < 1200 or result.returncode:
            return {'status': 'unavailable'}
        windows = []
        for row in payload.get('windows') or []:
            if not isinstance(row, dict):
                continue
            label = row.get('label')
            used, reset = row.get('used_percent'), row.get('resets_at')
            boundary = timestamp(reset)
            if not isinstance(label, str) or label.lower() not in LABELS or row.get('scope', 'account') != 'account':
                continue
            if type(used) not in (int, float) or not 0 <= used <= 100 or (reset is not None and (not boundary or boundary <= now)):
                continue
            windows.append({'label': label, 'used_percent': used, 'resets_at': reset, 'scope': 'account'})
        return {'status': 'ok', 'fetched_at': stamp.isoformat(), 'windows': windows} if windows else {'status': 'unavailable'}
    except (OSError, ValueError, TypeError, subprocess.TimeoutExpired):
        return {'status': 'unavailable'}


def refresh(hermes, directory):
    data = {'version': 1, 'profile': 'default', 'providers': {p: usage(hermes, p) for p in PROVIDERS}}
    data['checked_at'] = datetime.now(timezone.utc).isoformat()
    directory.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=directory, delete=False) as file:
        temp = Path(file.name)
        try:
            json.dump(data, file)
            file.close()
            os.replace(temp, directory / CACHE)
        finally:
            temp.unlink(missing_ok=True)
    return {p: provider['status'] for p, provider in data['providers'].items()}


def default_dir():
    if sys.platform == 'darwin':
        base = Path.home() / 'Library/Application Support'
    else:
        base = Path(os.environ.get('XDG_CONFIG_HOME') or Path.home() / '.config')
    return base / 'Hermes/plugin-files/data/abo-leiste'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--hermes', default=shutil.which('hermes'), help='Hermes CLI executable')
    parser.add_argument('--data-dir', type=Path, default=default_dir(), help='abo-leiste plugin data directory override')
    args = parser.parse_args()
    if not args.hermes:
        parser.error('Hermes CLI not on PATH; pass --hermes /path/to/hermes')
    try:
        print(json.dumps(refresh(args.hermes, args.data_dir)))
    except OSError as exc:
        parser.exit(1, f'Could not write local quota cache: {exc}\n')
