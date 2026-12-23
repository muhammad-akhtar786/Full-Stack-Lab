import { createApp } from './app.js';

const PORT = process.env.PORT || 3000;
createApp().listen(PORT, () => {
  console.log(`BugTracker API listening on http://localhost:${PORT}`);
});
