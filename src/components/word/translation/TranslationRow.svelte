<script lang="ts">
	import type { Translation } from '@linguistica/api/client';
	import { p } from '../../../lib/router';

	interface Props {
		language: string;
		translations: Translation[];
	}

	const { language, translations }: Props = $props();

	const languageNames: Record<string, string> = {
		en: 'English',
		de: 'German',
		es: 'Spanish',
		fr: 'French',
		ru: 'Russian',
		jp: 'Japanese',
	};
</script>

<div class="translation-row">
	<div class="language">{languageNames[language] || 'Unknown'}</div>

	<div class="values">
		{#each translations as translation (translation.id)}
			<a href={p('/word/:word', { params: { word: translation.b.value } })}>{translation.b.value}</a>
		{/each}
	</div>
</div>

<style>
	.translation-row {
		display: flex;
		flex-direction: row;

		.language {
			min-width: 5em;
			width: 5em;
			font-weight: bold;
		}

		.values {
			color: var(--color-primary);

			a {
				text-decoration: none;
				color: var(--color-primary);
				cursor: pointer;
				font-variation-settings: 'slnt' 0;
				transition: font-variation-settings 100ms ease;

				&:hover {
					font-variation-settings: 'slnt' -5;
				}

				&:not(:last-child)::after {
					content: ', ';
				}
			}
		}
	}
</style>
