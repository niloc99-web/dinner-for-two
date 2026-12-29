# Dinner for two

A shared dinner plan and shopping list for two people. One static page (`index.html`) on GitHub Pages, with Firebase for the shared data.

- The recipes and the plan are not in this repository. They are in Firestore, behind the shared sign-in (`firestore.rules`).
- `config.js` holds the public Firebase settings.
- `sync.js` is built from `src/sync.js` with `src/build.sh`.
