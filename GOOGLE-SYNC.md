# Google sync on GitHub Pages

Export a backup in Settings on each device first. The existing private site uses its own sync. Export there and restore once in the GitHub version if moving.

1. In https://console.firebase.google.com create a dedicated Chordfolio project and register a Web app. Keep the public firebaseConfig object. Never use admin credentials.
2. Enable Google in Authentication → Sign-in method. Add azyuen.github.io to Authentication → Settings → Authorized domains.
3. Create a default Cloud Firestore database in production mode. Publish these rules in the dedicated project's Firestore Rules tab. Do not replace another app's rules.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /chordfolioUsers/{uid} {
      function owner() {
        return request.auth != null && request.auth.uid == uid;
      }
      allow get, delete: if owner();
      allow create, update: if owner()
        && request.resource.data.keys().hasOnly(['library','version'])
        && request.resource.data.library is string
        && request.resource.data.version is string;
    }
  }
}
```

4. After deployment, open Settings → Set up Google sync on each device and paste the web configuration object with double-quoted values. Start with the device containing your primary library. After reload choose Sign in with Google and Enable sync. Wait for Synced. Repeat with the same account on the other device. Allow popups if necessary.
5. Verify a test song and a practice day appear on the other device after closing practice and tapping Sync now. If both libraries changed, Keep both combines charts and set lists. Local practice entries win for overlapping dates. Different chart revisions may create duplicates.

Songs, chord preferences, set lists and practice summaries share one document capped at 1,000,000 bytes. Local copies remain after sign-out. Use personal devices. Audio is processed locally. Sync is deferred while a chart editor, Practice Room or Stage is active. Reconnect and reopen Settings to check status after offline edits.
