# Wanwan Christmas Tree

A customizable Christmas card built with Three.js, based on the existing
noel-particle-tree project. This directory has its own project files and does
not include the original Git history.

## Run

Open `index.html` in Chrome or Edge, or run:

```sh
python -m http.server 8766 --bind 127.0.0.1
```

Visit http://127.0.0.1:8766/.

## Develop

Edit the source JavaScript and HTML files. After changing scene sources, run:

```sh
python build-export-assets.py
```

This refreshes `editor-assets.js`, which is used by previews and HTML exports.
Drafts are stored in the current browser and website origin.

## Credits

The existing project includes particle sampling adapted from Hairu Fan's
Interactive Xmas Tree. See `LICENSE-interactive-xmas-tree.txt`.
Three.js and font data retain their notices in `vendor/`.
Reusing source code does not transfer authorship or remove applicable licenses.
