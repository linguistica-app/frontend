<script lang="ts">
	import { Spring } from 'svelte/motion';
	import { Search } from '@lucide/svelte';
	import { createInfiniteQuery, createQuery, keepPreviousData, noop, useQueryClient } from '@tanstack/svelte-query';
	import { api } from '../lib/api.ts';
	import { untrack } from 'svelte';
	import { p } from '../lib/router.ts';
	import Button from './ui/Button.svelte';
	import WordList from './WordList.svelte';

	const queryClient = useQueryClient();

	let { onselect, onupdate = null, seed = '', animate = true } = $props();

	let word = $state(untrack(() => seed));
	let placeholder = $state(0);
	let sentinel: Element | null = $state(null);
	let wordList: WordList | null = $state(null);

	const placeholders = createQuery(() => ({
		queryKey: ['suggestions'],
		queryFn: () => api.wordsClient.suggestions(),
		staleTime: 86400,
	}));

	const results = createInfiniteQuery(() => ({
		queryKey: ['search', word],
		queryFn: ({ pageParam }) => api.wordsClient.search(word, pageParam),
		initialPageParam: {
			limit: 5,
			page: 1,
			fuzzy: false,
		},
		getNextPageParam: (lastPage, allPages, lastPageParam) => {
			if (lastPage.length >= 5) {
				return {
					...lastPageParam,
					page: lastPageParam.page + 1,
				};
			}

			if (!lastPageParam.fuzzy) {
				return {
					...lastPageParam,
					page: 1,
					fuzzy: true,
				};
			}

			return null;
		},
		select: (data) => data.pages.flatMap((page) => page),
		placeholderData: keepPreviousData,
		enabled: !!word,
	}));

	// Animate placeholders
	$effect(() => {
		let timeout = 0;

		const write = () => {
			if (placeholders.data) {
				placeholder = Math.floor(Math.random() * placeholders.data.length);
			} else {
				placeholder = 0;
			}

			timeout = setTimeout(write, Math.max(5000, Math.floor(Math.random() * 10000)));
		};
		write();

		return () => clearTimeout(timeout);
	});

	// Pre-fetch top three results
	$effect(() => {
		for (const result of results.data?.slice(0, 3) || []) {
			queryClient
				.query({
					queryKey: ['word', result],
					queryFn: () => api.wordsClient.overview(result),
				})
				.catch(noop);
		}
	});

	// Responsible for grabbing next page of results in infinite query
	$effect(() => {
		if (sentinel == null || !results.hasNextPage || results.isFetching) return;

		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				results.fetchNextPage();
			}
		});
		observer.observe(sentinel);

		return () => observer.disconnect();
	});

	const resultsHeightAnimation = new Spring(0, {
		stiffness: 0.15,
		damping: 0.8,
	});

	const resultHeightObserver = (node) => {
		const observer = new ResizeObserver((entries) => {
			resultsHeightAnimation.target = entries.reduce((acc, el) => acc + el.borderBoxSize[0].blockSize, 0);
		});

		observer.observe(node);

		return {
			destroy() {
				observer.disconnect();
			},
		};
	};

	const handleSelect = () => {
		if (word && word !== '') {
			onselect(word);
		} else {
			onselect(placeholders.data?.[placeholder]);
		}
	};

	const onkeydown = (event: KeyboardEvent) => {
		if (event.key === 'ArrowDown') {
			wordList?.focus();
		}
		if (event.key === 'Enter') {
			handleSelect();
		}
	};
</script>

<div class="wrapper" style:--has-results={word !== '' ? 1 : 0}>
	<div class="search-bar">
		<Search />

		<div class="input-wrapper">
			<input bind:value={word} type="text" oninput={() => onupdate?.(word)} {onkeydown} />

			{#if word === '' && animate}
				<div class="placeholders" style:--index={placeholder}>
					{#each placeholders.data as p (p)}
						<div class="placeholder">{p}</div>
					{/each}
				</div>
			{/if}
		</div>

		<Button onclick={handleSelect}>Search</Button>
	</div>

	<div class="results">
		<div class="results-container" style:height={`${resultsHeightAnimation.current}px`}>
			<div class="results-wrapper" use:resultHeightObserver>
				<WordList
					bind:this={wordList}
					href={(value: string) => p('/word/:word', { params: { word: value } })}
					words={results.data || []}
				/>

				<div bind:this={sentinel}></div>
			</div>
		</div>

		<div class="results-stats">
			{results.data?.length} Results
		</div>
	</div>
</div>

<style>
	.wrapper {
		position: relative;
		z-index: 100;

		.search-bar {
			display: flex;
			flex-direction: row;
			align-items: center;
			background: white;
			padding: 1em;
			gap: 1em;
			border-radius: 0.5em;
			transition: border-radius 200ms;

			@container style(--has-results: 1) {
				border-radius: 0.5em 0.5em 0 0;
			}

			.input-wrapper {
				position: relative;
				flex-grow: 10;
				min-width: 3em;

				input {
					width: 100%;
					font-size: 22px;
					border: none;

					&:focus {
						outline: none;
					}
				}

				.placeholders {
					position: absolute;
					font-size: 22px;
					top: 0;
					height: 100%;
					overflow: hidden;
					pointer-events: none;

					.placeholder {
						color: var(--color-secondary-text);
						height: 100%;
						transform: translateY(calc(var(--index) * 100% * -1));
						transition: transform 500ms ease-in-out;
					}
				}
			}
		}

		.results {
			position: absolute;
			top: 100%;
			width: 100%;
			background: white;
			transition: height 200ms;
			overflow: hidden;

			.results-wrapper {
				min-height: 0;
				max-height: max(10em, 40vh);
				overflow-y: scroll;
			}

			.results-stats {
				padding: 0.5em;
				text-align: center;
				font-size: 12px;
			}

			@container style(--has-results: 0) {
				height: 0;
			}

			@container style(--has-results: 1) {
				height: auto;
			}
		}
	}
</style>
