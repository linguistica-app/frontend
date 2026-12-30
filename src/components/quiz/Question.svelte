<script lang="ts">
	import { type QuizQuestion } from '@linguistica/api/client';
	import Card from '../ui/Card.svelte';
	import QuestionBody from './QuestionBody.svelte';
	import LoadingSpinner from '../ui/LoadingSpinner.svelte';

	interface Props {
		data?: QuizQuestion;
		i: number;
		value: string;
	}

	let { data, i, value = $bindable() }: Props = $props();
</script>

<Card title={`Question ${i + 1}`}>
	{#snippet children()}
		<div class="question" style:height={data ? 'auto' : 0}>
			{#if data}
				{#if data.context}
					<i>{data.context}</i>
				{/if}

				<p>{data.prompt}</p>

				<QuestionBody bind:value {data} />
			{/if}
		</div>
	{/snippet}

	{#snippet extra()}
		{#if !data}
			<LoadingSpinner />
		{/if}
	{/snippet}
</Card>

<style>
	.question {
		display: flex;
		flex-direction: column;
		transition: height 500ms;
		gap: 0.5em;
	}
</style>
