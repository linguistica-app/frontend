<script lang="ts">
	import { type Snippet } from 'svelte';
	import { getFormContext } from '../../context/form';

	interface Props {
		value?: string;
		label?: string;
		foldedValue?: (value: string) => string;

		folded?: Snippet<[string]>;
	}

	let {
		value = $bindable(''),
		label,
		foldedValue = (value) => value,

		folded,
	}: Props = $props();

	const id = $props.id();

	const context = getFormContext();
</script>

<div class="string-input" class:folded={context.folded}>
	{#if !context.folded}
		{#if label}
			<label for={id}>{label}</label>
		{/if}

		<input bind:value {id} type="text" disabled={!context.enabled} />
	{:else}
		{#if folded}
			{@render folded(foldedValue(value))}
		{:else}
			<span>{foldedValue(value)}</span>
		{/if}
	{/if}
</div>

<style>
	.string-input {
		display: flex;
		flex-direction: column;

		input {
			padding: 0.5em;
			outline: none;
		}
	}
</style>
