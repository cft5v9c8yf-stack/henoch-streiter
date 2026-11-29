// The fonts ship with the app (no outside requests, rule 10), the same files as in Henoch.
import '@fontsource/literata/latin-400.css';
import '@fontsource/literata/latin-400-italic.css';
import '@fontsource/literata/latin-600.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-600.css';
import './app/streiter.css';
import { registerSW } from 'virtual:pwa-register';
// The app itself: generated from the preview by scripts/uebernehmen.py.
import './app/streiter.js';

// Offline and installable. A new version is taken on the next start, never in the middle of a set.
registerSW({ immediate: true });
