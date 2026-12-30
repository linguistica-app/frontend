import { LinguisticaClient } from '@linguistica/api/client';
import { config } from '@linguistica/config/frontend';
import { auth } from '../state/auth.svelte';

const credential = {
	getBearerToken: async () => auth.user!.access_token!,
};

export const api = new LinguisticaClient(config.api.endpoint, credential, {
	allowInsecureConnection: true,
	retryOptions: {
		maxRetries: 0,
	},
	additionalPolicies: [
		{
			position: 'perCall',
			policy: {
				name: 'removeUnnecessaryHeaders',
				async sendRequest(request, next) {
					request.headers.delete('x-ms-useragent');
					return next(request);
				},
			},
		},
	],
});
