<script lang="ts">
 import MenuCard from "../../lib/MenuCard.svelte";
 let {data}=$props();
 let kataKunci=$state(""),kategoriDipilih=$state("Semua");
 const tersaring = $derived(data.menu.filter((m: { nama: string; kategori: string }) =>m.nama.toLowerCase().includes(kataKunci.trim().toLowerCase())&&(kategoriDipilih==="Semua"||m.kategori===kategoriDipilih)));
</script>
<div class="page-heading"><div><span class="eyebrow">OUR SELECTION</span><h1>Katalog Menu</h1><p>Pilihan sajian kafe yang diperbarui langsung dari dapur.</p></div><span class="status" class:online={data.dariApi} class:offline={!data.dariApi}><i></i>{data.dariApi?"Terhubung ke API":"Mode Offline (Data Cadangan)"}</span></div>
<div class="filter-bar"><input bind:value={kataKunci} placeholder="⌕  Cari nama menu..."/><select bind:value={kategoriDipilih}><option>Semua</option><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></div>
<p class="result-count">MENAMPILKAN <b>{tersaring.length}</b> MENU</p>
{#if !tersaring.length}<div class="empty">Tidak ada menu yang cocok dengan pencarianmu.</div>{:else}<div class="menu-grid">{#each tersaring as menu (menu.id)}<MenuCard {menu}/>{/each}</div>{/if}
