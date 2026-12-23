#!/usr/bin/env python3
"""Send a build to the closed test on Google Play.

  play_upload.py check            sign in and show the version numbers
  play_upload.py check-new        the same, but fail if the version number is used
  play_upload.py upload APP.aab   do that, then upload and release to testers

Needs PLAY_SERVICE_ACCOUNT_JSON in the environment. See docs/play-upload.md.
"""
import json
import os
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PACKAGE = 'com.gymnix.workoutlogger'
TRACK = 'alpha'  # "Closed testing - Alpha". Never production: that stays a manual step.
API = f'androidpublisher/v3/applications/{PACKAGE}/edits'
HOST = 'https://androidpublisher.googleapis.com'


class PlayError(Exception):
    pass


def app_version(gradle):
    return int(re.search(r'versionCode\s+(\d+)', gradle)[1]), re.search(r'versionName\s+"([^"]+)"', gradle)[1]


def sign_in():
    raw = os.environ.get('PLAY_SERVICE_ACCOUNT_JSON', '').strip()
    if not raw:
        raise PlayError('Add the secret PLAY_SERVICE_ACCOUNT_JSON first. See docs/play-upload.md')
    from google.auth.transport.requests import AuthorizedSession
    from google.oauth2 import service_account
    try:
        info = json.loads(raw)
        creds = service_account.Credentials.from_service_account_info(info, scopes=['https://www.googleapis.com/auth/androidpublisher'])
    except (ValueError, AttributeError, TypeError):
        # Not shown in full: the message could hold part of the key.
        raise PlayError('PLAY_SERVICE_ACCOUNT_JSON is not a service account key. Paste the whole .json file.') from None
    return AuthorizedSession(creds)


def call(session, method, url, **kwargs):
    from google.auth.exceptions import GoogleAuthError, TransportError
    try:
        reply = session.request(method, url, timeout=300, **kwargs)
    except (TransportError, OSError):
        raise PlayError('Lost the connection to Google. Check Play Console, then try again.') from None
    except GoogleAuthError:
        raise PlayError('Google did not accept the service account key. It may have been deleted: make a new one.') from None
    if reply.status_code >= 400:
        try:
            message = reply.json()['error']['message']
        except (ValueError, KeyError, TypeError):
            message = reply.text[:300]
        raise PlayError(f'Google Play said ({reply.status_code}): {message}')
    return reply.json() if reply.content else {}


def run(session, action, version_code, version_name, notes='', bundle=None):
    edits = f'{HOST}/{API}'
    edit = f"{edits}/{call(session, 'POST', edits, json={})['id']}"
    committed = False
    try:
        track = call(session, 'GET', f'{edit}/tracks/{TRACK}')
        uploaded = [b['versionCode'] for b in call(session, 'GET', f'{edit}/bundles').get('bundles', [])]
        for release in track.get('releases', []):
            print(f"On Closed testing - Alpha now: {release.get('name', '?')} ({release.get('status')})")
        newest = max(uploaded, default=0)
        is_new = version_code > newest
        print(f'In this repository: {version_name} (versionCode {version_code}). Newest on Google Play: {newest}.')
        if action == 'check':
            print('Connected to Google Play.' + ('' if is_new else ' Raise versionCode in android/app/build.gradle before sending.'))
            return
        if not is_new:
            raise PlayError(f'versionCode {version_code} is already used. Raise it above {newest} in android/app/build.gradle.')
        if action == 'check-new':
            print('Ready to send.')
            return

        language = call(session, 'GET', f'{edit}/details')['defaultLanguage']
        sent = call(session, 'POST', f"{HOST}/upload/{edit[len(HOST) + 1:]}/bundles?uploadType=media",
                    data=bundle, headers={'Content-Type': 'application/octet-stream'})
        if sent['versionCode'] != version_code:
            raise PlayError(f"The build is versionCode {sent['versionCode']}, expected {version_code}.")
        release = {'name': f'{version_code} ({version_name})', 'versionCodes': [str(version_code)], 'status': 'completed'}
        if notes:
            release['releaseNotes'] = [{'language': language, 'text': notes}]
        call(session, 'PUT', f'{edit}/tracks/{TRACK}', json={'track': TRACK, 'releases': [release]})
        # Without this, Google would cancel a review that is already running.
        commit = f'{edit}:commit?changesInReviewBehavior=ERROR_IF_IN_REVIEW'
        try:
            call(session, 'POST', commit)
            print(f'Sent {version_name} to closed testers. Google may review it first.')
        except PlayError as err:
            if 'changesNotSentForReview' not in str(err):
                if 'review' in str(err).lower():
                    raise PlayError(f'Nothing was sent. Google may still be reviewing an earlier change: try again when it is done. {err}') from None
                raise
            call(session, 'POST', f'{commit}&changesNotSentForReview=true')
            print(f'::warning::Uploaded {version_name}, but Google wants you to press "Send for review" in Play Console > Publishing overview.')
        committed = True
    finally:
        if not committed:
            try:
                session.request('DELETE', edit, timeout=60)  # leave no half-done change behind
            except Exception:
                pass  # it expires by itself; keep the real error message


def main(args):
    if args[:1] not in (['check'], ['check-new'], ['upload']) or len(args) != (2 if args[0] == 'upload' else 1):
        raise PlayError(__doc__)
    code, name = app_version((ROOT / 'android/app/build.gradle').read_text())
    notes = (ROOT / 'store-assets/whats-new.txt').read_text().strip()
    if len(notes) > 500:
        raise PlayError(f'store-assets/whats-new.txt is {len(notes)} characters. Google allows 500.')
    if args[0] != 'upload':
        run(sign_in(), args[0], code, name)
    else:
        with open(args[1], 'rb') as bundle:
            run(sign_in(), 'upload', code, name, notes, bundle)


if __name__ == '__main__':
    try:
        main(sys.argv[1:])
    except PlayError as err:
        print(f'::error::{err}')
        sys.exit(1)
