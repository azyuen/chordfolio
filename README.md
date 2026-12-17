# chordfolio
Simple chord chart for guitarists

## Run

The entire app lives in index.html. No build or dependencies are needed. For a local preview, run `python3 -m http.server 8000` in the repository and open http://localhost:8000.

For GitHub Pages, select Settings → Pages → Deploy from a branch → main → / (root). Once deployed, open https://azyuen.github.io/chordfolio/ in Safari.

## Write a chart

Choose New song, set the original key and enter a chart like this.

```text
[Verse 1]
! Palm mute
[G]Follow the [C]river

[Chorus]
! Build
[Em]All the way [D]home
```

You can also paste chords above lyrics or import plain text and basic ChordPro files. Check spacing after conversion.

- Verse split groups verse headings on the left and other sections on the right.
- Tap a chord to choose a fingering for that occurrence. Edit the list to save preferred options for that chord. Fingering choices are specific to the current key. Editing a lyric line resets its choices.
- Use + and − to transpose. Stage hides the toolbar. Fit resizes the chart down to 9px, then allows scrolling.
- Use Songs → Export backup before switching browsers or sites. Restore backup appends songs and merges voicing preferences. Charts are stored in browser local storage and do not sync through GitHub.
