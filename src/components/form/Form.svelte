<script lang="ts" generics="TData, TError, TVariables, TContext">
	import type { CreateMutationResult } from '@tanstack/svelte-query';
	import { setFormContext } from '../../context/form';
	import { untrack, type Snippet } from 'svelte';
	import Button from '../ui/Button.svelte';

	interface Props {
		mutation: CreateMutationResult<TData, TError, TVariables, TContext>;

		folded?: boolean;
		initialValue: TVariables;

		components: Snippet<[TVariables]>;
		action?: Snippet | null;
	}

	const {
		mutation,

		folded = false,
		initialValue,

		components,
		action,
	}: Props = $props();

	const value: TVariables = $state(untrack(() => initialValue));

	setFormContext({
		get enabled() {
			return !mutation.isPaused;
		},
		get folded() {
			return folded;
		},
	});
</script>

{@render components(value)}

{#if action}
	{@render action()}
{:else if action !== null}
	<Button isLoading={mutation.isPending} onclick={() => mutation.mutate(value)}>Submit</Button>
{/if}

<style>
</style>
