<script lang="ts">
	import type { Snippet } from 'svelte';
	import { auth } from '../state/auth.svelte.ts';
	import { p } from '../lib/router.ts';
	import Definition from '../components/word/definition/StandaloneDefinition.svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const isAuthenticated = $derived(!!auth.user && !auth.user.expired);
</script>

<div class="layout-main">
	<div class="content">
		{#if isAuthenticated}
			<header>
				<a class="home-link" href={p('/')}>linguistica</a>

				<div class="links">
					<a href={p('/profile')}>My Profile</a>
				</div>
			</header>

			<div class="body">
				{@render children()}
			</div>

			<footer>Made with ❤️ by Nathan Seymour</footer>
		{:else}
			<div class="authentication-screen">
				<Definition
					definition={{
						word: {
							value: 'Authentication',
							language: 'en',
							meta: {
								pos: 'noun',
								tags: ['technical'],
							},
						},
						definition: 'the annoying, but necessary process of determining your identity.',
						source: {
							name: 'Your Local Shitty Developer',
						},
					}}
				/>
			</div>
		{/if}
	</div>
</div>

<style>
	.layout-main {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		overflow-y: auto;

		.content {
			@container style(--environment: 'desktop') {
				width: 80%;
			}

			@container style(--environment: 'mobile') {
				width: 100%;
			}

			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 0 1em 0 1em;
			min-height: 100vh;

			header {
				width: 100%;
				height: 4em;
				min-height: 4em;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;

				.home-link {
					text-decoration: none;
					font-size: 20px;
					font-weight: 800;
					color: black;
				}

				.links {
					display: flex;
					flex-direction: row;
					gap: 1em;

					a {
						color: inherit;
						text-decoration: none;
					}
				}
			}

			.body {
				flex: 1;
				width: 100%;
			}

			footer {
				width: 100%;
				padding: 1em;
				text-align: center;
			}

			.authentication-screen {
				width: 100%;
				height: 100vh;
				display: grid;
				place-items: center;
			}
		}
	}
</style>
