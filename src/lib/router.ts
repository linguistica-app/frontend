import { createRouter } from 'sv-router';
import { authenticate, callback } from './auth';
import Home from '../routes/Home.svelte';
import Overview from '../routes/word/Overview.svelte';
import AuthCallback from '../routes/auth/AuthCallback.svelte';
import Main from '../layouts/Main.svelte';
import Quiz from '../routes/Quiz.svelte';
import QuizResult from '../routes/QuizResult.svelte';
import Profile from '../routes/Profile.svelte';

export const { p, navigate, isActive, route } = createRouter({
	'/': {
		'/': Home,
		'/profile': Profile,
		'/word/:word': Overview,
		'/quiz/:id': Quiz,
		'/quiz/attempt/:id/result': QuizResult,
		hooks: {
			afterLoad: authenticate,
		},
		layout: Main,
	},
	'/auth/callback': {
		'/': AuthCallback,
		hooks: {
			afterLoad: callback,
		},
		layout: Main,
	},
	'/auth/silent': {
		'/': AuthCallback,
		hooks: {
			afterLoad: callback,
		},
	},
});
