<script lang="ts">
	import { LoaderCircle } from '@lucide/svelte';
</script>

<div class="loading-spinner">
	<LoaderCircle />
</div>

<style>
	.loading-spinner {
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

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>
