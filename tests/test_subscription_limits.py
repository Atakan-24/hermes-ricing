from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import runpy
import subprocess
import tempfile
import unittest
from unittest.mock import patch

source = Path(__file__).parents[1] / 'scripts/refresh-subscription-limits.py'
refresh = runpy.run_path(source)['refresh']
CODEX, CLAUDE = 'openai-codex', 'claude-subscription-directsdk-experimental'


class SubscriptionLimits(unittest.TestCase):
    def test_cache_keeps_only_account_windows_and_reports_missing_login(self):
        now = datetime.now(timezone.utc)
        window = {'label': 'Session', 'used_percent': 28, 'resets_at': (now+timedelta(hours=2)).isoformat()}
        def call(args, **kwargs):
            self.assertEqual(args[:5], ['/fixture/hermes', '-p', 'default', 'usage', '--provider'])
            self.assertEqual(args[6:], ['--json'])
            provider = args[5]
            payload = {'provider': provider, 'fetched_at': now.isoformat(), 'details': ['not persisted']}
            if provider == CODEX:
                payload['windows'] = [window, {**window, 'scope': 'model'},
                                      {**window, 'resets_at': (now-timedelta(hours=1)).isoformat()},
                                      {**window, 'label': 'Weekly', 'used_percent': 101}]
            else:
                payload['unavailable_reason'] = 'no Claude subscription login found'
            return subprocess.CompletedProcess(args, 0, json.dumps(payload), '')
        with patch('subprocess.run', side_effect=call), tempfile.TemporaryDirectory() as folder:
            self.assertEqual(refresh('/fixture/hermes', Path(folder)), {CODEX: 'ok', CLAUDE: 'login_required'})
            [file] = Path(folder).iterdir()
            parsed = json.loads(file.read_text())
            self.assertEqual(parsed['profile'], 'default')
            self.assertEqual(parsed['providers'][CODEX]['windows'], [{**window, 'scope': 'account'}])
            self.assertEqual(parsed['providers'][CLAUDE], {'status': 'login_required'})
            self.assertNotIn('not persisted', file.read_text())

    def test_timeout_replaces_previous_data_with_unavailable(self):
        with patch('subprocess.run', side_effect=subprocess.TimeoutExpired('hermes', 35)), tempfile.TemporaryDirectory() as folder:
            cache = Path(folder) / 'subscription-limits.json'
            cache.write_text('{"stale": true}')
            self.assertEqual(refresh('/fixture/hermes', Path(folder)), {CODEX: 'unavailable', CLAUDE: 'unavailable'})
            self.assertNotIn('stale', json.loads(cache.read_text()))


if __name__ == '__main__':
    unittest.main()
