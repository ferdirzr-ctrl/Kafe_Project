<script lang="ts">
 import {onMount} from "svelte";
 import {listMenu,createMenu,updateMenu,deleteMenu,ApiError,type Menu,type KategoriMenu} from "../../../lib/api";
 let daftar=$state<Menu[]>([]),memuat=$state(true),mengirim=$state(false),pesan=$state(""),errors=$state<{field:string;message:string}[]>([]);
 let editId=$state<number|null>(null),nama=$state(""),kategori=$state<KategoriMenu>("Kopi"),harga=$state(15000),stok=$state(10);
 async function muat(){memuat=true;try{daftar=await listMenu();pesan="";}catch(e){pesan=e instanceof ApiError?e.message:"Gagal memuat menu.";}finally{memuat=false;}}
 onMount(muat);
 function reset(){editId=null;nama="";kategori="Kopi";harga=15000;stok=10;errors=[];}
 function edit(m:Menu){editId=m.id;nama=m.nama;kategori=m.kategori;harga=m.harga;stok=m.stok;pesan="";errors=[];}
 async function simpan(e:SubmitEvent){e.preventDefault();mengirim=true;pesan="";errors=[];const data={nama,kategori,harga:Number(harga),stok:Number(stok)};
 try{if(editId!==null){await updateMenu(editId,data);pesan="Menu berhasil diperbarui.";}else{await createMenu(data);pesan="Menu baru berhasil ditambahkan.";}reset();await muat();}
 catch(e){if(e instanceof ApiError){pesan=e.message;errors=e.errors;}else pesan="Terjadi kesalahan tak terduga.";}finally{mengirim=false;}}
 async function hapus(id:number){if(!confirm("Yakin ingin menghapus menu ini?"))return;try{await deleteMenu(id);if(editId===id)reset();pesan="Menu berhasil dihapus.";await muat();}catch(e){pesan=e instanceof ApiError?e.message:"Gagal menghapus menu.";}}
</script>
<div class="admin-title-block"><span class="eyebrow">CONTROL CENTER</span><h1>Manajemen Menu</h1><p>Kelola produk, harga, kategori, dan ketersediaan stok kafe.</p></div>
<div class="admin-grid"><section class="panel"><div class="panel-heading"><div><span class="eyebrow">MENU EDITOR</span><h2>{editId!==null?`Edit Menu #${editId}`:"Tambah Menu"}</h2></div><span class="panel-icon">＋</span></div>
<form onsubmit={simpan} novalidate>
<label>Nama Menu<input bind:value={nama} placeholder="Contoh: Es Kopi Susu"/></label>
<label>Kategori<select bind:value={kategori}><option value="Kopi">Kopi</option><option value="Non-Kopi">Non-Kopi</option><option value="Makanan">Makanan</option></select></label>
<div class="form-row"><label>Harga (Rp)<input type="number" bind:value={harga}/></label><label>Stok<input type="number" bind:value={stok}/></label></div>
<div class="form-actions"><button class="btn-primary" disabled={mengirim}>{mengirim?"Menyimpan...":editId!==null?"Simpan Perubahan":"Tambah Menu"}</button>{#if editId!==null}<button type="button" class="btn-light" onclick={reset}>Batal</button>{/if}</div>
</form>
{#if pesan}<p class="notice" class:error={errors.length>0}>{pesan}</p>{/if}{#if errors.length}<ul class="field-errors">{#each errors as er}<li><b>{er.field}</b>: {er.message}</li>{/each}</ul>{/if}
</section>
<section class="panel list-panel"><div class="panel-heading"><div><span class="eyebrow">DATABASE</span><h2>Daftar Menu</h2></div><span class="count">{daftar.length} item</span></div>
{#if memuat}<p class="muted">Memuat data menu...</p>{:else if !daftar.length}<p class="muted">Belum ada menu di database.</p>{:else}
<div class="table-wrap"><table><thead><tr><th>Menu</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody>{#each daftar as item (item.id)}<tr class:editing={editId===item.id}><td><b>{item.nama}</b><small>{item.kategori}</small></td><td class="nowrap">Rp {item.harga.toLocaleString("id-ID")}</td><td><span class="stock-tag" class:zero={item.stok===0}>{item.stok}</span></td><td><div class="table-actions"><button class="btn-small" onclick={()=>edit(item)}>Edit</button><button class="btn-small delete" onclick={()=>hapus(item.id)}>Hapus</button></div></td></tr>{/each}</tbody></table></div>{/if}</section></div>
