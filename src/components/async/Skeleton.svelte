<script lang="ts">
	interface Props {
		lines?: number;
	}

	let { lines = 1 }: Props = $props();
</script>

<div class="skeleton">
	{#each { length: Math.max(1, lines) } as _, line (line)}
		<div class="skeleton-line"></div>
	{/each}
</div>

<style>
	.skeleton-line {
		height: 1rem;
		width: 100%;
		background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
		background-size: 200% 100%;
		animation: shimmer 1.5s infinite linear;

		&:first-child {
			border-radius: 0.25em 0.25em 0 0;
		}

		&:last-child {
			border-radius: 0 0 0.25em 0.25em;
		}
	}

	@keyframes shimmer {
		0% {
			background-position: 200% 0;
		}
		100% {
			background-position: -200% 0;
		}
	}
</style>
