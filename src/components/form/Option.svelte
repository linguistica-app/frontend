<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getMultiSelectContext } from '../../context/multiselect';

	interface Props {
		value: string;
		children: Snippet;
	}

	const { value, children }: Props = $props();

	const context = getMultiSelectContext();
</script>

<div class={`option ${context.style}`}>
	{#if context.style === 'chips'}
		<button class:selected={context.value.has(value)} onclick={() => context.onselect(value)}>
			{@render children()}
		</button>
	{/if}
</div>

<style>
	.chips {
		button {
			color: inherit;
			padding: 1em;
			cursor: pointer;
			border: none;
			border-radius: 0.25em;
			transition: background 200ms;

			&.selected {
				color: white;
				background: var(--color-primary);
			}
		}
	}
</style>
