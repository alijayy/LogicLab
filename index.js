import { registerRootComponent } from 'expo';
import App from './App';

// Only load global.css when running in a browser (webpack/web). Guarding this
// prevents native/Metro/Babel from trying to process CSS imports which can
// cause errors during native builds.
if (typeof document !== 'undefined') {
	try {
		require('./global.css');
	} catch (e) {
		// In case CSS can't be loaded (e.g., server/non-web env), log and continue
		// The error isn't fatal for native runs.
		// console.warn('Could not load global.css', e);
	}
}

// Register the main component to make sure the app mounts on web/native
registerRootComponent(App);
