<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
		title?: string;
		extra?: Snippet;
	}

	let { children, title = '', extra }: Props = $props();
</script>

<div class="card">
	<div class="header">
		<h1 class="title">{title}</h1>

		<div class="extra">
			{@render extra?.()}
		</div>
	</div>

	<div class="contents">
		{@render children?.()}
	</div>
</div>

<style>
	.card {
		background: white;
		border-radius: 0.5em;
		padding: 1em;
		display: flex;
		flex-direction: column;
		gap: 1em;

		.header {
			display: flex;
			flex-direction: row;
			justify-content: space-between;

			.title {
				font-family: var(--font-header);
				font-size: 28px;
				font-weight: 400;
			}
		}
	}
</style>
