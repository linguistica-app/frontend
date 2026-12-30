<script lang="ts">
	import { createMutation } from '@tanstack/svelte-query';
	import { api } from '../../lib/api';
	import { navigate } from '../../lib/router';
	import Card from '../ui/Card.svelte';
	import Button from '../ui/Button.svelte';

	let { word, language } = $props();

	let questionCount = $state(10);
	let difficulty: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' = $state('C1');
	let extraInstructions = $state('');

	const generate = createMutation(() => ({
		mutationFn: () =>
			api.quizzesClient.create({
				context: word,
				language,
				difficulty,
				questionCount,
				extraInstructions,
			}),
		onSuccess: (data) => {
			navigate('/quiz/:id', { params: { id: data.id } });
		},
	}));
</script>

<Card title="Quiz">
	<div class="quiz">
		<p>Ready to test your understanding of "{word}"? Try a quiz!</p>

		<div class="input">
			<p>Number of Questions:</p>
			<input type="number" bind:value={questionCount} />
		</div>

		<div class="input">
			<p>Difficulty:</p>
			<select bind:value={difficulty}>
				<option value="A1">A1</option>
				<option value="A2">A2</option>
				<option value="B1">B1</option>
				<option value="B2">B2</option>
				<option value="C1">C1</option>
				<option value="C2">C2</option>
			</select>
		</div>

		<div class="input">
			<p>Extra Instructions:</p>
			<input type="text" bind:value={extraInstructions} />
		</div>

		<Button title="Begin" onclick={generate.mutate} />
	</div>
</Card>

<style>
	.quiz {
		display: flex;
		flex-direction: column;
		gap: 1em;

		.input {
			display: flex;
			flex-direction: column;
		}
	}
</style>
