import { mount } from 'svelte';

import './lib/router.js';

import './app.css';
import App from './App.svelte';

mount(App, {
	target: document.getElementById('app'),
});
