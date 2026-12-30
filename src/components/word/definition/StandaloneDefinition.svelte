<script lang="ts">
	import { type components } from '@linguistica/api';

	interface Props {
		definition: components['schemas']['Definition'];
	}

	const { definition }: Props = $props();
</script>

<div class="definition">
	<h1>{definition.word.value}</h1>

	<div class="info">
		{#if definition.word.meta.pos}
			<p>{definition.word.meta.pos}</p>
		{/if}

		{#if definition.word.meta.tags}
			<i>{definition.word.meta.tags.join(', ')}</i>
		{/if}
	</div>

	<p class="definition-text">{definition.definition}</p>

	<div class="footer">
		<i>{definition.source.name}</i>
	</div>
</div>

<style>
	.definition {
		background: white;
		border-radius: 1em;
		padding: 1em;

		h1 {
			font-weight: 400;
			font-family: var(--font-header);
		}

		.definition-text {
			padding: 1em 0 1em 0;
		}

		.footer {
			text-align: center;
			font-size: 12px;
		}
	}
</style>
