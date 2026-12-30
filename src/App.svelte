<script lang="ts">
	import { QueryClient, QueryCache } from '@tanstack/svelte-query';
	import { PersistQueryClientProvider } from '@tanstack/svelte-query-persist-client';
	import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
	import { Router } from 'sv-router';
	import { get, set, del } from 'idb-keyval';
	import { authenticate } from './lib/auth.ts';

	const queryClient = new QueryClient({
		queryCache: new QueryCache({
			onError: (error: any, query) => {
				if (error.status === '401') authenticate();

				console.error(`Query with hash ${query.queryHash} failed due to: ${error.message}`);
			},
		}),
		defaultOptions: {
			queries: {
				networkMode: 'offlineFirst',
				gcTime: 1000 * 60 * 60 * 24,
				retry: (failureCount, error: any) => false,
			},
		},
	});

	queryClient.setQueryDefaults(['search'], {
		staleTime: 1000 * 60 * 10,
	});

	queryClient.setQueryDefaults(['word'], {
		staleTime: 1000 * 60 * 10,
	});

	const persister = createAsyncStoragePersister({
		storage: {
			getItem: get,
			setItem: set,
			removeItem: del,
		},
	});
</script>

<PersistQueryClientProvider client={queryClient} persistOptions={{ persister }}>
	<Router />
</PersistQueryClientProvider>
