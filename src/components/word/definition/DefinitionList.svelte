<script lang="ts">
	import type { Definition } from '@linguistica/api/client';
	import { p } from '../../../lib/router';

	interface Props {
		definitions: Definition[];
	}

	const { definitions }: Props = $props();
</script>

{#if definitions.length}
	<div class="definitions">
		<h2>Definitions</h2>

		<div class="wrapper">
			{#each definitions as definition, i (definition.id)}
				<div class="definition">
					<div class="index">{i + 1}</div>
					<div class="body">
						{#each new Intl.Segmenter( definition.word.language, { granularity: 'word' } ).segment(definition.definition) as segment (segment)}
							{#if segment.isWordLike}
								<a class="word" href={p('/word/:word', { params: { word: segment.segment } })}>{segment.segment}</a>
							{:else}
								<span>{segment.segment}</span>
							{/if}
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
{/if}

<style>
	.definitions {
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

			.definition {
				display: flex;
				flex-direction: row;

				.index {
					font-family: serif;
					font-weight: bolder;
					font-size: 20px;
					color: var(--color-primary);
					min-width: 1em;
					width: 1em;
				}

				.body {
					.word {
						color: black;
						text-decoration: none;
						font-variation-settings: 'slnt' 0;
						transition: font-variation-settings 100ms ease;

						&:hover {
							font-variation-settings: 'slnt' -5;
						}
					}
				}
			}
		}
	}
</style>
