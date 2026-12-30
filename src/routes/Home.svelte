<script lang="ts">
	import { useQueryClient } from '@tanstack/svelte-query';
	import History from '../components/History.svelte';
	import SearchBar from '../components/SearchBar.svelte';
	import { navigate } from '../lib/router.js';

	const queryClient = useQueryClient();

	let titleHeight = $state(0);
	let searchBarPopulated = $state(false);
</script>

<div class="home" style:--search-bar-populated={searchBarPopulated ? 1 : 0} style:--title-height="{titleHeight}px">
	<h1 bind:clientHeight={titleHeight}>Words Mean Everything.</h1>

	<div class="search-bar">
		<SearchBar
			onselect={(word: string) => {
				navigate('/word/:word', { params: { word } });
				queryClient.invalidateQueries({ queryKey: ['history'] });
			}}
			onupdate={(word: string) => (searchBarPopulated = !!word)}
		/>
	</div>

	<div class="cards">
		<History />
	</div>
</div>

<style>
	.home {
		width: 100%;
		height: 100%;
		min-height: 0;
		display: flex;
		flex-direction: column;

		h1 {
			anchor-name: --title;
			padding: 1em;
			text-align: center;
			text-decoration: none;
			font-weight: 400;
			font-size: 42px;
			font-family: var(--font-header);
			min-height: 0;
			transition: opacity 100ms ease-in-out 150ms;

			@container style(--environment: 'mobile') and style(--search-bar-populated: 1) {
				opacity: 0;
			}
		}

		.search-bar {
			transition: transform 300ms ease-in-out;

			@container style(--environment: 'mobile') and style(--search-bar-populated: 1) {
				transform: translateY(calc(var(--title-height) * -1));
			}
		}

		.cards {
			margin-top: 3em;
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(10em, 1fr));
			gap: 1em;
		}
	}
</style>
