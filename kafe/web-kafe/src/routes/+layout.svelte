<script lang="ts">
 import "../app.css";
 import type {Snippet} from "svelte";
 import {sesi} from "../lib/auth.svelte";
 let {children}:{children:Snippet}=$props();
</script>
<svelte:head><meta name="theme-color" content="#142c25"/><meta name="description" content="Katalog dan manajemen stok Kafe Kampus"/></svelte:head>
<header class="navbar"><a class="brand" href="/"><span class="brand-mark">K</span><span>Kafe Kampus<small>COFFEE & KITCHEN</small></span></a>
<nav><a href="/">Beranda</a><a href="/menu">Katalog Menu</a><a href="/admin/menu">Admin</a>{#if !sesi.token}<a class="nav-login" href="/login">Masuk</a>{:else}<a class="nav-login" href="/admin/menu">Dashboard</a>{/if}</nav></header>
<main class="container">{@render children()}</main>
<footer>© 2026 Kafe Kampus · Sistem Katalog Menu & Manajemen Stok</footer>
