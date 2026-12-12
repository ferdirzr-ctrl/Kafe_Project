<script lang="ts">
 import type {Menu} from "./api";
 let {menu}:{menu:Menu}=$props();
 const tersedia=$derived(menu.stok>0);
</script>
<article class="menu-card" class:available={tersedia} class:soldout={!tersedia}>
 <div class="card-top"><span class="category">{menu.kategori}</span><span class="stock">{tersedia?`Stok ${menu.stok}`:"Habis"}</span></div>
 <h3>{menu.nama}</h3><div class="card-bottom"><strong>Rp {menu.harga.toLocaleString("id-ID")}</strong><span>{tersedia?"Tersedia":"Kosong"}</span></div>
</article>
