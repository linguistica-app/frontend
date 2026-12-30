<script lang="ts">
	import Card from '../ui/Card.svelte';

	interface Props {
		error: Error;
	}

	const { error }: Props = $props();
</script>

<Card title="Error">
	{error.message}
</Card>
