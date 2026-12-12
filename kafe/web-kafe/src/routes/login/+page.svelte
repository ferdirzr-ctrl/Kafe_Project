<script lang="ts">
 import {goto} from "$app/navigation";
 import {simpanSesi} from "../../lib/auth.svelte";
 const API_URL=import.meta.env.VITE_API_URL||"http://localhost:4000/api";
 let email=$state(""),password=$state(""),pesan=$state(""),mengirim=$state(false);
 async function kirim(e:SubmitEvent){e.preventDefault();pesan="";mengirim=true;try{
 const r=await fetch(`${API_URL}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
 const d=await r.json();if(!r.ok||!d.success){pesan=d.message??"Login gagal.";return;}
 simpanSesi(d.data.token,{email:d.data.user.email});goto("/admin/menu");
 }catch{pesan="Tidak dapat terhubung ke server API.";}finally{mengirim=false;}}
</script>
<div class="auth-wrap"><form class="auth-card" onsubmit={kirim}><span class="eyebrow">ADMIN ACCESS</span><h1>Selamat datang.</h1><p>Masuk untuk mengelola katalog dan stok Kafe Kampus.</p>
<label>Email<input type="email" bind:value={email} placeholder="ferdirzr@gmail.com" required/></label>
<label>Password<input type="password" bind:value={password} placeholder="Masukkan password" required/></label>
<button class="btn-primary full" disabled={mengirim}>{mengirim?"Memproses...":"Masuk ke Dashboard →"}</button>
{#if pesan}<p class="error-msg">{pesan}</p>{/if}
</form></div>
