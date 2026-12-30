<script lang="ts">
	import { Check } from '@lucide/svelte';
	import type { QuizQuestion } from '@linguistica/api/client';

	interface Props {
		data: QuizQuestion;
		value: string;
	}

	let { data, value = $bindable() }: Props = $props();
</script>

<div class="question-body">
	{#if data.body.type === 'multiple-choice'}
		<div class="multiple-choice">
			{#each data.body.options as option (option)}
				<div class="choice" onclick={() => (value = option)}>
					{#if value === option}
						<Check width={16} height={16} />
					{/if}

					<span>{option}</span>
				</div>
			{/each}
		</div>
	{:else}
		<div class="free-response">
			<input type="text" bind:value />
		</div>
	{/if}
</div>

<style>
	.multiple-choice {
		display: flex;
		flex-direction: column;
		gap: 0.5em;
		margin-top: 1em;

		.choice {
			border: 1px solid black;
			border-radius: 0.25em;
			padding: 0.5em;
			cursor: pointer;
			display: flex;
			flex-direction: row;
			align-items: center;
			gap: 1em;
		}
	}

	.free-response {
		display: flex;
		margin-top: 1em;

		input {
			width: 100%;
		}
	}
</style>
