<script lang="ts">
	import { LoaderCircle } from '@lucide/svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		isLoading?: boolean;
		icon?: Snippet;
		onclick?: (e: MouseEvent) => void;
	}
	let { children, isLoading, icon, onclick }: Props = $props();
</script>

<div class="wrapper" style:--state={isLoading ? 'loading' : 'normal'}>
	<button type="button" {onclick} disabled={isLoading}>
		<span class="loading-circle">
			<LoaderCircle />
		</span>

		<span class="title">{@render children?.()}</span>

		<span class="icon">
			{@render icon?.()}
		</span>
	</button>
</div>

<style>
	.wrapper {
		display: flex;

		button {
			border: none;
			font: inherit;
			color: white;
			background: var(--color-primary);
			padding: 0.75em 1em 0.75em 1em;
			border-radius: 0.25em;
			cursor: pointer;
			user-select: none;
			text-align: center;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-evenly;
			transition: filter 200ms;
			flex-grow: 100;

			@container style(--state: normal) {
				&:hover {
					filter: brightness(0.95);
				}

				&:active {
					filter: brightness(0.9);
				}
			}

			@container style(--state: loading) {
				filter: brightness(0.8);
			}

			.loading-circle {
				display: grid;
				place-items: center;
				animation: spin 800ms ease-in-out infinite;
				overflow: hidden;
				transition: width 200ms;

				@container style(--state: normal) {
					width: 0;
				}

				@container style(--state: loading) {
					width: auto;
				}
			}

			.title {
				text-align: center;
			}

			.icon {
				display: grid;
				place-items: center;
			}
		}
	}

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>
