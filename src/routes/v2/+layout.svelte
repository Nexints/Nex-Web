<script>
    let { children } = $props();
</script>

<svelte:head>
    <title>Nexint's Website</title>
</svelte:head>

{@render children()}

<style>
    :global(body:has(.legacy-v2)) {
        background-color: #000;
        margin: 0;
        padding: 0;
    }
</style>
