<script lang="ts">
	import { createQuery, keepPreviousData } from '@tanstack/svelte-query';
	import { api } from '../lib/api';
	import { p } from '../lib/router';
	import Card from './ui/Card.svelte';
	import WordList from './WordList.svelte';

	const words = createQuery(() => ({
		queryKey: ['history'],
		queryFn: () => api.wordsClient.history(),
		placeholderData: keepPreviousData,
	}));
</script>

{#if words.data?.length}
	<Card title="Recently Searched Words">
		<WordList
			striped={true}
			numbered={true}
			href={(word: string) => p('/word/:word', { params: { word } })}
			words={words.data}
		/>
	</Card>
{/if}
