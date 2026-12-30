<script lang="ts">
	interface Props {
		numbered?: boolean;
		striped?: boolean;
		enableKeyboardNavigation?: boolean;
		onselect?: (word: string) => void;
		href?: (word: string) => any;
		words: string[];
	}

	const { numbered = false, striped = false, enableKeyboardNavigation = true, href, words }: Props = $props();

	let focusedIndex = $state(0);
	let elements: HTMLElement[] = $state([]);

	export function focus() {
		elements[focusedIndex].focus();
	}

	function onkeydown(e: KeyboardEvent) {
		if (!enableKeyboardNavigation) return;

		if (e.key === 'ArrowDown') {
			focusedIndex = Math.min(++focusedIndex, words.length - 1);
		}

		if (e.key === 'ArrowUp') {
			focusedIndex = Math.max(--focusedIndex, 0);
		}

		focus();
	}
</script>

<div class="word-list" style:--striped={striped ? 1 : 0}>
	{#each words as word, i (word)}
		<a
			bind:this={elements[i]}
			class="word"
			href={href?.(word)}
			tabindex={i === focusedIndex && enableKeyboardNavigation ? 0 : -1}
			{onkeydown}
		>
			{#if numbered}
				<span>{`${i + 1}. `}</span>
			{/if}

			{word}
		</a>
	{/each}
</div>

<style>
	.word-list {
		display: flex;
		flex-direction: column;

		.word {
			cursor: pointer;
			width: 100%;
			text-decoration: none;
			color: inherit;
			padding: 0.5em;
			transition: background 200ms;

			&:hover,
			&:focus-visible {
				outline: none;
				background: rgba(0, 0, 0, 0.03);
			}

			&:active {
				background: rgba(0, 0, 0, 0.05);
			}

			@container style(--striped: 1) {
				&:nth-child(odd) {
					background: var(--color-gray);
				}
			}
		}
	}
</style>
