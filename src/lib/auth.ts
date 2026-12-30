import { UserManager, WebStorageStateStore } from 'oidc-client-ts';
import { config } from '@linguistica/config/frontend';
import { auth } from '../state/auth.svelte.ts';
import { route, navigate } from './router.ts';

export const manager = new UserManager({
	...config.auth,
	automaticSilentRenew: true,
	userStore: new WebStorageStateStore({ store: window.localStorage }),
});

manager.events.addSilentRenewError(async (e) => {
	console.error(`Failed to silently renew due to: ${e.message}`);
	console.error('Redirecting to sign-in page!');

	auth.state = 'login';
	await manager.signinRedirect({
		state: {
			path: btoa(route.pathname || '/'),
		},
	});
});

export const authenticate = async () => {
	auth.state = 'load';
	auth.user = await manager.getUser();
	if (auth.user && !auth.user.expired) {
		return;
	}

	console.error('Access token is expired. Performing silent sign in...');

	try {
		auth.state = 'silent';
		auth.user = await manager.signinSilent();
	} catch (e) {
		if (e instanceof Error) {
			console.error(`Failed to silently renew due to: ${e.message}`);
		}

		console.error('Redirecting to sign-in page!');

		auth.state = 'login';
		await manager.signinRedirect({
			state: {
				path: btoa(route.pathname || '/'),
			},
		});
	}
};

export const callback = async () => {
	auth.state = 'callback';
	auth.user = (await manager.signinCallback()) || null;
	if (!auth.user || auth.user.expired) {
		console.error('Received invalid callback!');
		window.location.href = '/'; // Just reload page because I could not be bothered.
	}

	// @ts-ignore
	const path = auth.user?.state?.path || null;

	// @ts-ignore
	navigate(path ? atob(path) : '/', { replace: true });
};
