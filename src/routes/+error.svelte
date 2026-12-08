<script>
    import { page } from "$app/state";
</script>

<h1>{page.status}</h1>
<p>{page.error?.message ?? "Something went wrong."}</p>
<a href="/">Return home</a>
