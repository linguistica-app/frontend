<script lang="ts">
	import { type Snippet, untrack } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { setMultiSelectContext } from '../../context/multiselect';

	interface Props {
		style?: 'chips';
		initialValue?: string[];
		label?: string;
		children?: Snippet;

		onchange?: (value: string[]) => void;
	}

	const {
		style = 'chips',
		initialValue = [],
		label,
		children,

		onchange,
	}: Props = $props();

	let value: SvelteSet<string> = new SvelteSet(untrack(() => initialValue));

	setMultiSelectContext({
		get style() {
			return style;
		},
		get value() {
			return value;
		},
		onselect(v: string) {
			if (!value.has(v)) {
				value.add(v);
			} else {
				value.delete(v);
			}

			onchange?.([...value]);
		},
	});
</script>

<div class={`multi-select ${style}`}>
	{#if label}
		<p>{label}</p>
	{/if}

	<div class="options">
		{@render children?.()}
	</div>
</div>

<style>
	.chips {
		p {
			margin-bottom: 1em;
		}

		.options {
			display: flex;
			flex-direction: row;
			justify-content: space-evenly;
		}
	}
</style>
