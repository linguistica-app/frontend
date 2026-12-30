<script lang="ts">
	import { createQuery } from '@tanstack/svelte-query';
	import { api } from '../lib/api';
	import { route } from '../lib/router';

	const result = createQuery(() => ({
		queryKey: ['quiz', 'attempt', route.params.id, 'result'],
		queryFn: async () => {
			const { data, error } = await api.GET('/quiz/attempt/{id}/result', {
				params: {
					path: {
						id: route.params.id!,
					},
				},
			});

			if (error) throw error;
			return data;
		},
		retry: true,
		retryDelay: 1000,
	}));
</script>

<div class="quiz-result">
	{#if result.isSuccess}
		{JSON.stringify(result.data)}
	{/if}
</div>
