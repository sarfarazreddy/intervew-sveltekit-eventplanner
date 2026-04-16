<script lang="ts">
    import '../app.css';
    import { onMount } from 'svelte';
    import { registerFluent } from '$lib';
    let { children } = $props();
 
    onMount(() => {
    registerFluent();
  });
</script>
 
{@render children()}