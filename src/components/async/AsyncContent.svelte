<script lang="ts" generics="TData, TError">
	import type { CreateQueryResult } from '@tanstack/svelte-query';
	import type { Snippet } from 'svelte';
	import ErrorCard from './ErrorCard.svelte';
	import Skeleton from './Skeleton.svelte';

	interface Props {
		query: CreateQueryResult<TData, TError>;
		content: Snippet<[TData]>;
		error?: Snippet<[TError]>;
		loading?: Snippet;
	}

	const { query, content, error, loading }: Props = $props();
</script>

{#if query.status === 'success'}
	{@render content(query.data)}
{:else if query.status === 'error'}
	{#if error}
		{@render error(query.error)}
	{:else}
		<ErrorCard error={query.error} />
	{/if}
{:else if query.status === 'pending'}
	{#if loading}
		{@render loading()}
	{:else}
		<Skeleton />
	{/if}
{/if}
