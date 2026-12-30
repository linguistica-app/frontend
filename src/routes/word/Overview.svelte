<script lang="ts">
	import { createMutation, createQuery, keepPreviousData, useQueryClient } from '@tanstack/svelte-query';
	import { untrack } from 'svelte';
	import { p, route, navigate } from '../../lib/router.ts';
	import { api } from '../../lib/api.ts';
	import { Bookmark } from '@lucide/svelte';
	import type { CreateQuiz } from '@linguistica/api/client';
	import LanguageSelector from '../../components/ui/LanguageSelector.svelte';
	import TranslationTable from '../../components/word/translation/TranslationTable.svelte';
	import DefinitionList from '../../components/word/definition/DefinitionList.svelte';
	import Card from '../../components/ui/Card.svelte';
	import Form from '../../components/form/Form.svelte';
	import WordList from '../../components/WordList.svelte';
	import AsyncContent from '../../components/async/AsyncContent.svelte';
	import Skeleton from '../../components/async/Skeleton.svelte';

	let language: string | null = $state(null);

	const queryClient = useQueryClient();

	const overview = createQuery(() => ({
		queryKey: ['word', route.params.word],
		queryFn: () => api.wordsClient.overview(route.params.word!),
		enabled: !!route.params.word,
		placeholderData: keepPreviousData,
	}));

	const related = createQuery(() => ({
		queryKey: ['word', route.params.word, 'related'],
		queryFn: () =>
			api.wordsClient.search(route.params.word!, {
				fuzzy: true,
				limit: 10,
				page: 1,
			}),
		enabled: !!route.params.word,
		placeholderData: keepPreviousData,
	}));

	const history = createMutation(() => ({
		mutationFn: (word: string) => api.wordsClient.addHistoryItem(word),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['history'] });
		},
	}));

	const generateQuiz = createMutation(() => ({
		mutationFn: (variables: CreateQuiz) => api.quizzesClient.create(variables),
		onSuccess: (data) => {
			navigate('/quiz/:id', { params: { id: data.id } });
		},
	}));

	$effect(() => {
		if (route.params.word) {
			untrack(() => history.mutate(route.params.word!));
		}
	});
</script>

<AsyncContent query={overview}>
	{#snippet content({ definitions, translations, languages })}
		<div class="overview">
			<div class="main">
				<div class="header">
					<h1>{route.params.word?.toLowerCase()}</h1>

					<LanguageSelector bind:value={language} {languages} />
				</div>

				<DefinitionList definitions={definitions.filter((d) => d.word.language === language)} />

				<TranslationTable translations={translations.filter((t) => t.a.language === language)} />
			</div>

			<div class="sidebar">
				<Card title="Actions">
					<div class="actions">
						<div class="action">
							<div class="icon">
								<Bookmark />
							</div>

							<div class="text">Save to List</div>
						</div>
					</div>
				</Card>

				<AsyncContent query={related}>
					{#snippet content(data)}
						<Card title="Related">
							<WordList
								striped={true}
								href={(value: string) => p('/word/:word', { params: { word: value } })}
								words={data}
							/>
						</Card>
					{/snippet}

					{#snippet loading()}
						<Card title="Related">
							<Skeleton lines={20} />
						</Card>
					{/snippet}
				</AsyncContent>

				{#if language}
					<Form
						title="Quiz"
						card={true}
						submitActionTitle="Generate Quiz"
						mutation={generateQuiz}
						foldable={true}
						fields={{
							context: {
								type: 'string',
								initialValue: route.params.word!,
								hidden: true,
							},
							language: {
								type: 'string',
								initialValue: language,
								hidden: true,
							},
							difficulty: {
								type: 'dropdown',
								initialValue: 'C1',
								options: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
							},
							questionCount: {
								type: 'number',
								initialValue: 10,
								min: 1,
								max: 15,
							},
							extraInstructions: {
								type: 'string',
							},
						}}
					/>
				{/if}
			</div>
		</div>
	{/snippet}

	{#snippet error(error)}
		<Card title="Not Found">
			<div class="word-not-found">
				{#if route.params.word}
					<p>No definition could be found for <i>{route.params.word}</i></p>

					<p>Could you have meant one of the following words?</p>

					<AsyncContent query={related}>
						{#snippet content(data)}
							<WordList
								striped={true}
								numbered={true}
								href={(value: string) => p('/word/:word', { params: { word: value } })}
								words={data}
							/>
						{/snippet}

						{#snippet loading()}
							<Skeleton lines={10} />
						{/snippet}
					</AsyncContent>
				{:else}
					<p>You didn't enter a search word, you dingus!</p>
				{/if}
			</div>
		</Card>
	{/snippet}
</AsyncContent>

<style>
	.overview {
		width: 100%;
		display: flex;

		@container style(--environment: 'desktop') {
			flex-direction: row;
			gap: 3em;
		}

		@container style(--environment: 'mobile') {
			flex-direction: column;
			gap: 1em;
		}

		.main {
			display: flex;
			flex-direction: column;
			gap: 1em;
			width: 100%;

			.header {
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;

				h1 {
					font-family: var(--font-header);
					font-weight: 400;
					font-size: 56px;
				}
			}
		}

		.sidebar {
			display: flex;
			flex-direction: column;
			gap: 1em;

			@container style(--environment: 'desktop') {
				width: 35em;
			}

			.actions {
				.action {
					display: flex;
					flex-direction: row;
					align-items: center;
					gap: 1em;
					row-rule: 1px solid black;
					cursor: pointer;
				}
			}
		}
	}

	.word-not-found {
		display: flex;
		flex-direction: column;
		gap: 1em;
	}
</style>
