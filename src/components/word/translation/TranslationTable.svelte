<script lang="ts">
	import type { Translation } from '@linguistica/api/client';
	import TranslationRow from './TranslationRow.svelte';

	interface Props {
		translations: Translation[];
	}

	const { translations }: Props = $props();

	const rows = $derived.by(() => {
		return Object.groupBy(translations, (translation) => translation.b.language);
	});
</script>

{#if Object.keys(translations).length}
	<div class="translations">
		<h2>Translations</h2>

		<div class="wrapper">
			{#each Object.entries(rows) as [language, values] (language)}
				<TranslationRow {language} translations={values!} />
			{/each}
		</div>
	</div>
{/if}

<style>
	.translations {
		h2 {
			font-family: var(--font-header);
			font-weight: 400;
			font-size: 28px;
		}

		.wrapper {
			display: flex;
			flex-direction: column;
			gap: 1em;
			padding: 0.5em;
			row-rule: 1px solid var(--color-secondary-text);
		}
	}
</style>
