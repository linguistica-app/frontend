import { type User } from 'oidc-client-ts';

interface AuthenticationState {
	state: 'load' | 'silent' | 'login' | 'callback' | null;
	user: User | null;
}

export const auth: AuthenticationState = $state({
	state: null,
	user: null,
});
