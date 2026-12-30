<script lang="ts">
	import { createMutation, createQuery } from '@tanstack/svelte-query';
	import { api } from '../lib/api';
	import type { ProfileMergePatchUpdate } from '@linguistica/api/client';
	import { languages } from '../lib/language';
	import AsyncContent from '../components/async/AsyncContent.svelte';
	import Form from '../components/form/Form.svelte';
	import StringInput from '../components/form/StringInput.svelte';
	import Card from '../components/ui/Card.svelte';
	import MultiSelect from '../components/form/MultiSelect.svelte';
	import Option from '../components/form/Option.svelte';

	const profile = createQuery(() => ({
		queryKey: ['profile'],
		queryFn: () => api.profilesClient.read(),
	}));

	const profileMutation = createMutation(() => ({
		mutationFn: (value: ProfileMergePatchUpdate) => api.profilesClient.update(value),
	}));
</script>

<AsyncContent query={profile}>
	{#snippet content(data)}
		<Card title="My Profile">
			<div class="profile">
				<Form mutation={profileMutation} initialValue={data}>
					{#snippet components(value)}
						<StringInput bind:value={value.name} label="Name" />

						<StringInput bind:value={value.bio} label="Bio" />

						<MultiSelect label="Languages" initialValue={Object.keys(data.languages)}>
							{#each Object.entries(languages) as [language, display] (language)}
								<Option value={language}>{display}</Option>
							{/each}
						</MultiSelect>

						{#if value.languages}
							{#each Object.keys(value.languages) as language (language)}
								<p>{languages[language]}</p>

								<StringInput bind:value={value.languages[language].learningStatement} label="Learning Statement" />
							{/each}
						{/if}
					{/snippet}
				</Form>
			</div>
		</Card>
	{/snippet}
</AsyncContent>

<style>
	.profile {
		display: flex;
		flex-direction: column;
		gap: 1em;
	}
</style>
