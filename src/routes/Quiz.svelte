<script lang="ts">
	import { createMutation, createQuery, experimental_streamedQuery as streamedQuery } from '@tanstack/svelte-query';
	import { navigate, route } from '../lib/router';
	import { config } from '@linguistica/config/frontend';
	import { auth } from '../state/auth.svelte.ts';
	import { JSONParser, type ParsedElementInfo } from '@streamparser/json-whatwg';
	import { type QuizContent, type QuizQuestion } from '@linguistica/api/client';
	import { api } from '../lib/api.ts';
	import Card from '../components/ui/Card.svelte';
	import Question from '../components/quiz/Question.svelte';

	let responses: Record<number, string> = $state({});

	const quiz = createQuery(() => ({
		queryKey: ['quiz', route.params.id],
		queryFn: () => api.quizzesClient.load(route.params.id!),
	}));

	const content = createQuery(() => ({
		queryKey: ['quiz', route.params.id, 'content'],
		queryFn: streamedQuery({
			streamFn: async function* ({ signal }) {
				const response = await fetch(`${config.api.endpoint}/quiz/${route.params.id!}/content`, {
					headers: {
						Authorization: `Bearer ${auth.user!.access_token}`,
					},
					signal,
				});

				if (!response.body) throw new Error('No response body');

				const parser = new JSONParser({
					paths: ['$.title', '$.questions.*'],
				});
				const reader = response.body.pipeThrough(parser).getReader();

				while (true) {
					const { done, value } = await reader.read();
					if (done) break;

					yield value;
				}
			},
			reducer(acc: QuizContent, chunk: ParsedElementInfo) {
				const quiz = {
					title: acc.title,
					questions: [...acc.questions],
				};

				if (chunk.key === 'title') {
					quiz.title = chunk.value as string;
				}

				if (chunk.stack[1]?.key === 'questions') {
					quiz.questions.push(chunk.value as unknown as QuizQuestion);
				}

				return quiz;
			},
			initialValue: {
				title: 'My Quiz',
				questions: [],
			} as QuizContent,
		}),
		retry: true,
		retryDelay: 1000,
		enabled: quiz.isSuccess,
	}));

	const _submit = createMutation(() => ({
		mutationFn: async () => null,
		onSuccess: (_data) => {
			navigate('/quiz/attempt/:id/result', { params: { id: route.params.id! } });
		},
	}));
</script>

<div class="quiz">
	{#if quiz.isSuccess}
		<h3>{content.data?.title || 'My Quiz'}</h3>

		{#each { length: quiz.data.questionCount }, i (i)}
			<Question {i} data={content.data?.questions[i]} bind:value={responses[i]} />
		{/each}
	{:else}
		<Card title="Not Found">
			<p>The quiz that you are looking for was not found.</p>
		</Card>
	{/if}
</div>

<style>
	.quiz {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 1em;
	}
</style>
