<script lang="ts">
	let { languages = [], value = $bindable(null) } = $props();

	let sortedLanguages = $derived(languages.toSorted());

	$effect(() => {
		if (languages.length > 0 && (!value || !languages.includes(value))) {
			value = languages[0];
		}
	});
</script>

<div class="language-selector" style:--selected-language={`--language-${value}`}>
	{#each sortedLanguages as language (language)}
		<div
			class="item language"
			onclick={() => (value = language)}
			style:anchor-name={`--language-${language}`}
			tabindex={0}
		>
			{language}
		</div>
	{/each}

	<div class="item floater"></div>
</div>

<style>
	.language-selector {
		display: flex;
		flex-direction: row;
		background: var(--color-gray);
		border-radius: 0.25em;
		position: relative;

		.item {
			width: 3em;
		}

		.language {
			padding: 1em;
			display: grid;
			place-items: center;
			z-index: 1;
			cursor: pointer;
		}

		.floater {
			position: absolute;
			background: white;
			border-radius: 0.5em;
			left: anchor(var(--selected-language) left);
			transition: left 200ms ease-in-out;
			height: 100%;
		}
	}
</style>
